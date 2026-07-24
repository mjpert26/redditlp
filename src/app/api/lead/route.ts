import { NextRequest, NextResponse } from "next/server";

// Force Node runtime (not edge) so all env vars and fetch timeouts behave as expected
export const runtime = "nodejs";

type LeadPayload = {
  amount?: string;
  revenue?: string;
  tenure?: string;
  firstName?: string;
  lastName?: string;
  businessName?: string;
  phone?: string;
  email?: string;
  website?: string; // honeypot — real users never fill this
  fillTimeMs?: number; // time from form render to submit
  submittedAt?: string;
  source?: string;
  pageUrl?: string;
  referrer?: string;
};

function isValidEmail(s: string) {
  return /^\S+@\S+\.\S+$/.test(s);
}

// Minimum ms a human plausibly needs to fill 5 fields
const MIN_FILL_TIME_MS = 3000;
const MAX_FIELD_LEN = 200;

// Per-IP rate limit (in-memory; resets on cold start, which is fine — it only
// needs to stop bursts, and burst spam hits a warm instance)
const RATE_LIMIT_MAX = 3;
const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000;
const submissionsByIp = new Map<string, number[]>();

function isRateLimited(ip: string | null): boolean {
  if (!ip) return false;
  const now = Date.now();
  const recent = (submissionsByIp.get(ip) || []).filter(
    (t) => now - t < RATE_LIMIT_WINDOW_MS
  );
  recent.push(now);
  submissionsByIp.set(ip, recent);
  // Opportunistic cleanup so the map doesn't grow unbounded
  if (submissionsByIp.size > 10000) {
    submissionsByIp.forEach((times, key) => {
      if (times.every((t) => now - t >= RATE_LIMIT_WINDOW_MS)) {
        submissionsByIp.delete(key);
      }
    });
  }
  return recent.length > RATE_LIMIT_MAX;
}

// Returns a reason string if the submission looks like spam, null if it looks human
function detectSpam(data: LeadPayload, ip: string | null): string | null {
  // Honeypot filled → bot autofilled the hidden field
  if (data.website) return "honeypot";

  // Missing timing token → didn't come from our form (direct API POST)
  if (typeof data.fillTimeMs !== "number") return "missing-fill-time";

  // Submitted faster than any human could type 5 fields
  if (data.fillTimeMs < MIN_FILL_TIME_MS) return "too-fast";

  // URLs or markup stuffed into name fields — classic comment-spam payload
  const textFields = [data.firstName, data.lastName, data.businessName];
  if (
    textFields.some(
      (f) => f && /https?:\/\/|www\.|<[a-z]/i.test(f)
    )
  ) {
    return "url-in-name";
  }

  // Absurdly long fields
  if (
    [...textFields, data.email, data.phone].some(
      (f) => f && f.length > MAX_FIELD_LEN
    )
  ) {
    return "field-too-long";
  }

  // US phone must be 10 digits (client strips formatting before submit)
  if (!/^\d{10}$/.test(data.phone || "")) return "bad-phone";

  if (isRateLimited(ip)) return "rate-limited";

  return null;
}

export async function POST(req: NextRequest) {
  let data: LeadPayload;
  try {
    data = await req.json();
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid JSON" }, { status: 400 });
  }

  // Validate
  const { firstName, lastName, businessName, phone, email } = data;
  if (!firstName || !lastName || !businessName || !phone || !email || !isValidEmail(email)) {
    return NextResponse.json(
      { ok: false, error: "Missing or invalid required fields" },
      { status: 400 }
    );
  }

  const ip =
    req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    req.headers.get("x-real-ip") ||
    null;

  // Silently drop spam: return the same success response as a real lead so
  // bots can't tell they were filtered, and never hit the webhooks.
  const spamReason = detectSpam(data, ip);
  if (spamReason) {
    console.log(
      "[lead:spam]",
      JSON.stringify({
        reason: spamReason,
        ip,
        userAgent: req.headers.get("user-agent") || null,
        email,
        receivedAt: new Date().toISOString(),
      })
    );
    return NextResponse.json({ ok: true });
  }

  // Enrich with server-side metadata (strip the anti-spam fields before forwarding)
  const { website: _hp, fillTimeMs: _ft, ...lead } = data;
  const enriched = {
    ...lead,
    ip,
    userAgent: req.headers.get("user-agent") || null,
    receivedAt: new Date().toISOString(),
  };

  // Fan out to one or more webhooks. Comma-separate URLs in LEAD_WEBHOOK_URL to send to multiple.
  const webhookEnv = process.env.LEAD_WEBHOOK_URL || "";
  const webhooks = webhookEnv
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean);

  const results: { url: string; ok: boolean; status?: number; error?: string }[] = [];

  await Promise.all(
    webhooks.map(async (url) => {
      try {
        const res = await fetch(url, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            ...(process.env.LEAD_WEBHOOK_SECRET
              ? { "X-Webhook-Secret": process.env.LEAD_WEBHOOK_SECRET }
              : {}),
          },
          body: JSON.stringify(enriched),
        });
        results.push({ url, ok: res.ok, status: res.status });
      } catch (err) {
        results.push({
          url,
          ok: false,
          error: err instanceof Error ? err.message : "unknown",
        });
      }
    })
  );

  // Always log server-side so nothing is lost even if a webhook fails
  console.log("[lead]", JSON.stringify({ enriched, results }));

  // Return success to the client even if webhooks fail, so the user doesn't get stuck.
  // Failed webhook deliveries are visible in Vercel function logs for debugging.
  return NextResponse.json({ ok: true });
}

export function GET() {
  return NextResponse.json({ ok: true, route: "/api/lead" });
}
