"use client";

import { useRef, useState } from "react";
import { IconLock, IconArrowRight, IconCheck } from "./Icons";

declare global {
  interface Window {
    fbq?: (...args: unknown[]) => void;
    rdt?: (...args: unknown[]) => void;
    gtag?: (...args: unknown[]) => void;
  }
}

type Fields = {
  firstName: string;
  lastName: string;
  businessName: string;
  email: string;
  phone: string;
};
type FieldKey = keyof Fields;

const EMAIL_RE = /^\S+@\S+\.\S+$/;

// Light US phone formatter — display only; raw digits are submitted.
function formatPhone(value: string) {
  const d = value.replace(/\D/g, "").slice(0, 10);
  if (d.length <= 3) return d;
  if (d.length <= 6) return `(${d.slice(0, 3)}) ${d.slice(3)}`;
  return `(${d.slice(0, 3)}) ${d.slice(3, 6)}-${d.slice(6)}`;
}

export default function LeadForm() {
  const [values, setValues] = useState<Fields>({
    firstName: "",
    lastName: "",
    businessName: "",
    email: "",
    phone: "",
  });
  const [errors, setErrors] = useState<Partial<Record<FieldKey, string>>>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);
  // Spam protection: honeypot field (bots autofill it) + time-to-submit.
  const [website, setWebsite] = useState("");
  const mountedAt = useRef(Date.now());

  function set<K extends FieldKey>(key: K, val: string) {
    setValues((v) => ({ ...v, [key]: val }));
    if (errors[key]) setErrors((e) => ({ ...e, [key]: undefined }));
  }

  function validateField(key: FieldKey, val: string): string | undefined {
    if (!val.trim()) return "Required";
    if (key === "email" && !EMAIL_RE.test(val.trim())) return "Enter a valid email";
    if (key === "phone" && val.replace(/\D/g, "").length < 10) return "Enter a valid phone";
    return undefined;
  }

  function onBlur(key: FieldKey) {
    const msg = validateField(key, values[key]);
    setErrors((e) => ({ ...e, [key]: msg }));
  }

  function validateAll() {
    const next: Partial<Record<FieldKey, string>> = {};
    (Object.keys(values) as FieldKey[]).forEach((k) => {
      const msg = validateField(k, values[k]);
      if (msg) next[k] = msg;
    });
    setErrors(next);
    return Object.keys(next).length === 0;
  }

  async function handleSubmit(e?: React.FormEvent) {
    e?.preventDefault();
    setFormError(null);

    if (!validateAll()) {
      // focus first invalid field
      const first = (Object.keys(values) as FieldKey[]).find((k) =>
        validateField(k, values[k])
      );
      if (first) document.getElementById(`lf-${first}`)?.focus();
      return;
    }

    setSubmitting(true);

    const payload = {
      firstName: values.firstName.trim(),
      lastName: values.lastName.trim(),
      businessName: values.businessName.trim(),
      email: values.email.trim(),
      phone: values.phone.replace(/\D/g, ""),
      website, // honeypot — must be empty for real users
      fillTimeMs: Date.now() - mountedAt.current,
      submittedAt: new Date().toISOString(),
      source: "reddit-landing",
      pageUrl: typeof window !== "undefined" ? window.location.href : "",
      referrer: typeof document !== "undefined" ? document.referrer : "",
    };

    try {
      const res = await fetch("/api/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (!res.ok) throw new Error(`Server responded ${res.status}`);

      try {
        window.fbq?.("track", "Lead");
        window.rdt?.("track", "Lead");
        window.gtag?.("event", "generate_lead", { value: 1, currency: "USD" });
      } catch {
        /* pixel errors shouldn't block success */
      }

      setSubmitted(true);
    } catch (err) {
      console.error(err);
      setFormError("Something went wrong. Please try again.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="form-card" id="apply">
      <div className="form-head">
        <h2>Get Your Funding Offers</h2>
        <p>
          <IconLock size={13} /> 60 seconds · No obligation · No credit impact
        </p>
      </div>

      <div className="form-body">
        {submitted ? (
          <div className="success" role="status" aria-live="polite">
            <div className="success-badge">
              <IconCheck size={32} strokeWidth={2.5} />
            </div>
            <h3>You&apos;re all set!</h3>
            <p>
              A Big Think Capital funding expert will reach out shortly — your
              offers are being prepared right now.
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} noValidate>
            {/* Honeypot — invisible to humans, bots autofill it. Do not remove. */}
            <div className="hp-field" aria-hidden="true">
              <label htmlFor="lf-website">Website</label>
              <input
                id="lf-website"
                name="website"
                type="text"
                tabIndex={-1}
                autoComplete="off"
                value={website}
                onChange={(e) => setWebsite(e.target.value)}
              />
            </div>

            <div className="field-row">
              <div className="field">
                <label htmlFor="lf-firstName">
                  First Name <span className="req">*</span>
                </label>
                <input
                  id="lf-firstName"
                  className="input"
                  type="text"
                  placeholder="Jane"
                  autoComplete="given-name"
                  value={values.firstName}
                  onChange={(e) => set("firstName", e.target.value)}
                  onBlur={() => onBlur("firstName")}
                  aria-invalid={!!errors.firstName}
                />
                {errors.firstName && (
                  <div className="field-error" role="alert">{errors.firstName}</div>
                )}
              </div>
              <div className="field">
                <label htmlFor="lf-lastName">
                  Last Name <span className="req">*</span>
                </label>
                <input
                  id="lf-lastName"
                  className="input"
                  type="text"
                  placeholder="Doe"
                  autoComplete="family-name"
                  value={values.lastName}
                  onChange={(e) => set("lastName", e.target.value)}
                  onBlur={() => onBlur("lastName")}
                  aria-invalid={!!errors.lastName}
                />
                {errors.lastName && (
                  <div className="field-error" role="alert">{errors.lastName}</div>
                )}
              </div>
            </div>

            <div className="field">
              <label htmlFor="lf-businessName">
                Business Name <span className="req">*</span>
              </label>
              <input
                id="lf-businessName"
                className="input"
                type="text"
                placeholder="Acme LLC"
                autoComplete="organization"
                value={values.businessName}
                onChange={(e) => set("businessName", e.target.value)}
                onBlur={() => onBlur("businessName")}
                aria-invalid={!!errors.businessName}
              />
              {errors.businessName && (
                <div className="field-error" role="alert">{errors.businessName}</div>
              )}
            </div>

            <div className="field">
              <label htmlFor="lf-email">
                Business Email <span className="req">*</span>
              </label>
              <input
                id="lf-email"
                className="input"
                type="email"
                inputMode="email"
                placeholder="jane@acme.com"
                autoComplete="email"
                value={values.email}
                onChange={(e) => set("email", e.target.value)}
                onBlur={() => onBlur("email")}
                aria-invalid={!!errors.email}
              />
              {errors.email && (
                <div className="field-error" role="alert">{errors.email}</div>
              )}
            </div>

            <div className="field">
              <label htmlFor="lf-phone">
                Phone Number <span className="req">*</span>
              </label>
              <input
                id="lf-phone"
                className="input"
                type="tel"
                inputMode="tel"
                placeholder="(555) 123-4567"
                autoComplete="tel"
                value={values.phone}
                onChange={(e) => set("phone", formatPhone(e.target.value))}
                onBlur={() => onBlur("phone")}
                aria-invalid={!!errors.phone}
              />
              {errors.phone && (
                <div className="field-error" role="alert">{errors.phone}</div>
              )}
            </div>

            {formError && (
              <div className="field-error" role="alert" style={{ marginBottom: 10 }}>
                {formError}
              </div>
            )}

            <button type="submit" className="btn-submit" disabled={submitting}>
              {submitting ? (
                <>
                  <span className="spinner" aria-hidden /> Submitting…
                </>
              ) : (
                <>
                  <IconLock size={17} /> Get My Funding Offers{" "}
                  <IconArrowRight size={17} />
                </>
              )}
            </button>
          </form>
        )}

        <div className="form-foot">
          <IconLock size={13} />
          <span>
            256-bit encrypted · No credit impact · No fees to apply
            <br />
            Trusted by 45,000+ businesses nationwide
          </span>
        </div>
      </div>
    </div>
  );
}
