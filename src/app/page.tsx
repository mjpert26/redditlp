import LeadForm from "@/components/LeadForm";
import ScrollReveal from "@/components/ScrollReveal";
import AuroraBlur from "@/components/AuroraBlur";
import ChromaCard from "@/components/ChromaCard";
import CountUp from "@/components/CountUp";
import SpotlightCard from "@/components/SpotlightCard";
import Marquee from "@/components/Marquee";
import {
  IconBank,
  IconBolt,
  IconChart,
  IconShield,
  IconBriefcase,
  IconRefresh,
  IconWrench,
  IconDoc,
  IconGlobe,
  IconHandshake,
  IconSparkle,
  IconStar,
  IconBuilding,
  IconCheck,
  IconArrowRight,
} from "@/components/Icons";

const PILLS = [
  "No hard credit pull",
  "Rates from 7%",
  "No minimum credit score",
  "Up to $1,000,000",
  "No application fees",
];

export default function Page() {
  return (
    <>
      <ScrollReveal />

      {/* TOP BAR */}
      <div className="topbar">
        Limited availability this week
        <span className="sep">·</span>
        <span className="hide-xs">No application fees · No hard credit pull · </span>
        Funding in 24–48 hours <span className="sep">—</span>{" "}
        <a href="#apply">Pre-Qualify Now →</a>
      </div>

      {/* NAV */}
      <header className="nav">
        <div className="nav-inner">
          <a
            href="https://bigthinkcapital.com"
            target="_blank"
            rel="noreferrer"
            className="nav-logo"
            aria-label="Big Think Capital"
          >
            <img src="/logo-white.png" alt="Big Think Capital" />
          </a>
          <div className="nav-actions">
            <a className="btn btn-gold nav-cta" href="#apply">
              Get Funded <IconArrowRight size={16} />
            </a>
          </div>
        </div>
      </header>

      {/* HERO */}
      <div className="hero-wrap">
        <AuroraBlur />
        <section className="hero">
          <div className="hero-copy">
            <span className="badge">
              <span className="live-dot" /> Funding available today
            </span>

            <h1>
              Up to $500K in Business Funding —{" "}
              <span className="accent">Even If Your Bank Said No.</span>
            </h1>

            <p className="hero-sub">
              No banks. No hard credit pull. No application fees.{" "}
              <strong>Pre-qualify in 60 seconds</strong> — funding as soon as
              today.
            </p>

            <div className="trust-pills">
              {PILLS.map((p) => (
                <span className="pill" key={p}>
                  <IconCheck size={14} strokeWidth={2.5} /> {p}
                </span>
              ))}
            </div>

            <div className="hero-stats" aria-label="Company results">
              <div className="stat">
                <span className="stat-num gold">
                  <CountUp to={1.5} decimals={1} prefix="$" suffix="B+" duration={1400} />
                </span>
                <span className="stat-label">Funded</span>
              </div>
              <div className="stat">
                <span className="stat-num">
                  <CountUp to={45} suffix="K+" duration={1400} />
                </span>
                <span className="stat-label">Clients</span>
              </div>
              <div className="stat">
                <span className="stat-num">24–48h</span>
                <span className="stat-label">Approval</span>
              </div>
              <div className="stat">
                <span className="stat-num">
                  <CountUp to={4.9} decimals={1} duration={1400} />
                </span>
                <span className="stat-label">Trustpilot</span>
              </div>
            </div>
          </div>

          {/* FORM */}
          <LeadForm />
        </section>
      </div>

      {/* TICKER */}
      <div className="ticker">
        <Marquee duration={48}>
          {[
            ["$182K", "Working Capital", "Houston, TX"],
            ["$750K", "SBA Loan", "Miami, FL"],
            ["$94K", "Equipment Loan", "Denver, CO"],
            ["$310K", "Line of Credit", "Atlanta, GA"],
            ["$1.1M", "Term Loan", "Los Angeles, CA"],
            ["$55K", "Working Capital", "Chicago, IL"],
            ["$490K", "Business Expansion", "Dallas, TX"],
          ].map(([amt, product, loc], i) => (
            <span className="t-item" key={i}>
              <strong>{amt}</strong> {product} · {loc}
              <span className="t-sep">|</span>
            </span>
          ))}
        </Marquee>
      </div>

      {/* THIS IS FOR YOU IF */}
      <section className="section">
        <div className="container split">
          <div>
            <span className="eyebrow">This Is For You If…</span>
            <h2 className="s-title">Sound familiar?</h2>
            <p className="s-sub">
              You don&apos;t need a perfect credit score or a Wall Street
              connection. You need a lender who actually gets it — and moves at
              the speed your business does.
            </p>
          </div>
          <div className="pain-grid">
            {[
              {
                icon: <IconBank size={22} />,
                t: "Your bank said no — or gave you the runaround",
                d: "Traditional banks reject roughly 80% of small-business loan applications. We fund what they won't.",
              },
              {
                icon: <IconBolt size={22} />,
                t: "You need capital this week — not next quarter",
                d: "Opportunities don't wait. Neither do we. Funding possible in as little as 24–48 hours.",
              },
              {
                icon: <IconChart size={22} />,
                t: "Strong revenue, but credit is thin",
                d: "We look at the full picture — cash flow, revenue, and trajectory. Not just a single number.",
              },
              {
                icon: <IconShield size={22} />,
                t: "You don't want a hard pull on your credit",
                d: "We pre-qualify with a soft pull only. Zero impact on your score to see your options.",
              },
            ].map((p) => (
              <div className="pain-card reveal" key={p.t}>
                <span className="pain-ic">{p.icon}</span>
                <div>
                  <h3>{p.t}</h3>
                  <p>{p.d}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <hr className="divider" />

      {/* CASE PROOF */}
      <section className="section">
        <div className="container center">
          <span className="eyebrow">Real Approvals. Real Businesses.</span>
          <h2 className="s-title">People just like you got funded</h2>
          <p className="s-sub">
            These aren&apos;t cherry-picked success stories. This is a Tuesday at
            Big Think Capital.
          </p>
        </div>
        <div className="container">
          <div className="case-grid">
            {[
              {
                amount: "$120K",
                label: "Approved in 48 hours",
                biz: "Construction company, Texas",
                score: "580 credit score",
                rev: "$45K / month revenue",
                quote:
                  "Banks said we weren't creditworthy. Big Think had us funded before the weekend.",
              },
              {
                amount: "$85K",
                label: "Funded same day",
                biz: "Restaurant owner, New York",
                score: "610 credit score",
                rev: "$38K / month revenue",
                quote:
                  "I needed working capital to cover payroll. They moved faster than I thought possible.",
              },
              {
                amount: "$310K",
                label: "Approved in 24 hours",
                biz: "Logistics company, Georgia",
                score: "640 credit score",
                rev: "$120K / month revenue",
                quote:
                  "We had a contract that required immediate capital. Big Think made it happen.",
              },
            ].map((c) => (
              <ChromaCard className="case-card reveal" key={c.amount}>
                <div className="case-amount">{c.amount}</div>
                <div className="case-label">{c.label}</div>
                <div className="case-rule" />
                <div className="case-row"><IconBuilding size={16} /> {c.biz}</div>
                <div className="case-row"><IconChart size={16} /> {c.score}</div>
                <div className="case-row"><IconSparkle size={16} /> {c.rev}</div>
                <div className="case-quote">&ldquo;{c.quote}&rdquo;</div>
              </ChromaCard>
            ))}
          </div>
        </div>
      </section>

      <hr className="divider" />

      {/* HOW IT WORKS */}
      <section className="section">
        <div className="container center">
          <span className="eyebrow">Simple Process</span>
          <h2 className="s-title">Funded in 3 steps</h2>
          <p className="s-sub">
            We&apos;ve stripped out everything that slows banks down — from first
            click to funded account in as little as 24 hours.
          </p>
        </div>
        <div className="container">
          <div className="steps">
            {[
              {
                n: "01",
                t: "Apply in 60 seconds",
                d: "Complete a quick online form. Soft credit pull only — no impact on your score, no bank visits, no mountains of paperwork.",
              },
              {
                n: "02",
                t: "Talk to your expert",
                d: "A dedicated Big Think Capital specialist calls you within hours, reviews your options, and walks you through the best offers.",
              },
              {
                n: "03",
                t: "Get funded fast",
                d: "Choose your offer, sign electronically, and receive capital as soon as the next business day. No waiting, no guessing.",
              },
            ].map((s) => (
              <div className="step reveal" key={s.n}>
                <div className="step-num">{s.n}</div>
                <h3>{s.t}</h3>
                <p>{s.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <hr className="divider" />

      {/* PRODUCTS */}
      <section className="section">
        <div className="container center">
          <span className="eyebrow">Funding Solutions</span>
          <h2 className="s-title">Every type of capital, under one roof</h2>
          <p className="s-sub">
            One application unlocks multiple offers. We match you to the right
            product — not just the fastest close.
          </p>
        </div>
        <div className="container">
          <div className="prod-grid">
            {[
              {
                icon: <IconBriefcase size={22} />,
                t: "Business Term Loans",
                d: "Fixed payments, clear timeline. Ideal for expansion, equipment, or consolidating debt. Rates from 7%.",
                r: "Up to $1,000,000",
              },
              {
                icon: <IconBank size={22} />,
                t: "SBA Loans",
                d: "Government-backed, low-interest, long-term. For real estate, major expansion, or refinancing existing debt.",
                r: "Up to $5,000,000",
              },
              {
                icon: <IconRefresh size={22} />,
                t: "Line of Credit",
                d: "Revolving access to funds. Draw what you need, repay, and borrow again. Only pay interest on what you use.",
                r: "Up to $500,000",
              },
              {
                icon: <IconBolt size={22} />,
                t: "Working Capital",
                d: "Fast cash for daily operations, payroll, or seasonal slowdowns. Repayments that flex with your revenue.",
                r: "Up to $500,000",
              },
              {
                icon: <IconWrench size={22} />,
                t: "Equipment Financing",
                d: "Fund machinery, vehicles, or tech without draining reserves. The equipment itself serves as collateral.",
                r: "Up to $500,000",
              },
              {
                icon: <IconDoc size={22} />,
                t: "Invoice Financing",
                d: "Turn outstanding invoices into immediate cash. Stop waiting on slow-paying clients to fund operations.",
                r: "Up to $5,000,000",
              },
            ].map((p) => (
              <SpotlightCard className="prod-card reveal" key={p.t}>
                <div className="prod-icon">{p.icon}</div>
                <h3>{p.t}</h3>
                <p>{p.d}</p>
                <div className="prod-range">{p.r}</div>
              </SpotlightCard>
            ))}
          </div>
        </div>
      </section>

      <hr className="divider" />

      {/* WHY BIG THINK */}
      <section className="section">
        <div className="container center">
          <span className="eyebrow">Why Big Think Capital</span>
          <h2 className="s-title">Banks say no. We find a way.</h2>
          <p className="s-sub">
            We&apos;re the direct source behind the biggest loan platforms —
            minus the middlemen, delays, and runaround.
          </p>
        </div>
        <div className="container">
          <div className="why-grid">
            {[
              {
                icon: <IconBolt size={22} />,
                t: "Same-Day Decisions",
                d: "Our real-time underwriting evaluates your application immediately. Most decisions arrive the same day you apply — no chasing.",
              },
              {
                icon: <IconShield size={22} />,
                t: "Soft Pull Only",
                d: "We check eligibility with a soft credit pull, so you can explore your options risk-free without touching your credit score.",
              },
              {
                icon: <IconGlobe size={22} />,
                t: "One App, Multiple Lenders",
                d: "We're connected to a broad network of lenders. One form gives you access to every product we offer — no shopping around.",
              },
              {
                icon: <IconHandshake size={22} />,
                t: "A Dedicated Expert in Your Corner",
                d: "Your funding specialist is an advisor, not a salesperson. They guide you to the best fit — even if that means telling you to wait.",
              },
            ].map((w) => (
              <div className="why-card reveal" key={w.t}>
                <span className="why-icon">{w.icon}</span>
                <div>
                  <h3>{w.t}</h3>
                  <p>{w.d}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <hr className="divider" />

      {/* TESTIMONIALS */}
      <section className="section">
        <div className="container center">
          <span className="eyebrow">Client Reviews</span>
          <h2 className="s-title">4.9 stars. 3,500+ verified reviews.</h2>
          <p className="s-sub">
            Real business owners. Real results. See why thousands choose Big
            Think Capital.
          </p>
        </div>
        <div className="container">
          <div className="testi-grid">
            {[
              {
                text: "They overlooked underwriting hurdles other companies couldn't handle and helped me take my business to the next level. Funding was next day — they held my hand the entire way.",
                author: "Marcus R.",
                role: "Construction Business Owner · Texas",
              },
              {
                text: "Daniel assisted me even while he was in the hospital. He and the entire team made me feel like family and showed me they were truly looking out for my best interests.",
                author: "Amanda S.",
                role: "Healthcare Business Owner · Florida",
              },
              {
                text: "The loan only took a few days to get approved and funded. Joe and Nic kept me in the loop the whole time and walked me through every step. Absolutely working with them again.",
                author: "Kevin M.",
                role: "Restaurant Owner · New York",
              },
            ].map((t) => (
              <div className="testi-card reveal" key={t.author}>
                <div className="stars" aria-label="5 out of 5 stars">
                  {[0, 1, 2, 3, 4].map((i) => (
                    <IconStar key={i} size={16} />
                  ))}
                </div>
                <p className="testi-text">&ldquo;{t.text}&rdquo;</p>
                <div className="testi-author">{t.author}</div>
                <div className="testi-role">{t.role}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA BAND */}
      <section className="cta-band">
        <div className="inner">
          <h2>
            Ready to <span className="accent">get funded?</span>
          </h2>
          <p>
            Apply in 60 seconds. Get matched to offers today. Funded as soon as
            tomorrow.
          </p>
          <div className="cta-actions">
            <a className="btn btn-gold" href="#apply">
              Start My Application <IconArrowRight size={18} />
            </a>
            <a className="btn btn-ghost" href="https://bigthinkcapital.com" target="_blank" rel="noreferrer">
              Learn More
            </a>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="footer">
        <img src="/logo-white.png" alt="Big Think Capital" />
        <div className="legal">
          © 2025 Big Think Capital · All rights reserved
          <br />
          <span className="gold">
            Rates from 7% · No credit impact to apply · Equal Opportunity Lender
          </span>
        </div>
      </footer>

      {/* STICKY MOBILE CTA — fixes the "button goes nowhere" on mobile */}
      <div className="mobile-cta">
        <a className="btn btn-gold" href="#apply">
          Get My Funding Offers <IconArrowRight size={18} />
        </a>
        <span className="ms">60 seconds · No credit impact · No fees</span>
      </div>
    </>
  );
}
