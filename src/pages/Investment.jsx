import { useState } from 'react';
import { Link } from 'react-router-dom';
import PageBanner from '../components/PageBanner.jsx';
import { useScrollReveal } from '../lib/scroll/useScrollReveal.js';
import { useSplitWords } from '../lib/scroll/useSplitWords.js';
import { useCounter } from '../lib/scroll/useCounter.js';
import { useRevealMix } from '../lib/scroll/useRevealMix.js';
import { useTiltCard } from '../lib/scroll/useTiltCard.js';
import { useMagnetic } from '../lib/scroll/useMagnetic.js';
import { usePinnedSequence } from '../lib/scroll/usePinnedSequence.js';
import { mergeRefs } from '../lib/scroll/mergeRefs.js';

const PATHS = [
  {
    eyebrow: 'For Capital Partners',
    title: 'Invest in solar with us',
    body: 'Long-duration, contracted cash flows from operating C&I and community-solar assets across NJ, NY, and CA.',
    href: '#invest',
  },
  {
    eyebrow: 'For Property Owners',
    title: 'Finance solar at your facility',
    body: 'PPA, lease, and direct-purchase structures that put a system on your roof or land with little or no capital expense.',
    href: '#finance',
  },
];

const INVEST_PILLARS = [
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none">
        <path d="M3 11l9-7 9 7v9a1 1 0 01-1 1h-5v-6h-6v6H4a1 1 0 01-1-1v-9z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
      </svg>
    ),
    label: 'Community Solar Portfolios',
    body: 'Diversified subscriber bases on regulated programs, delivering predictable revenue and strong tax-equity demand.',
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none">
        <path d="M3 20h18M5 20V10m4 10V6m4 14v-9m4 9V8m4 12V12" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      </svg>
    ),
    label: 'C&I Rooftop & Ground-Mount',
    body: 'Long-tenor PPAs with investment-grade hosts, designed and built in-house for predictable performance.',
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none">
        <path d="M4 19V8m6 11V5m6 14v-7m6 7V11" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      </svg>
    ),
    label: 'Tax-Equity & ITC Monetization',
    body: 'Structured equity, debt, and IRA transferability strategies that maximize after-tax returns on every MW.',
  },
];

const INVEST_STATS = [
  { value: '15+',  label: 'Years operating' },
  { value: '300+', label: 'Projects deployed' },
  { value: '60MW', label: 'Under management' },
  { value: '20yr', label: 'Avg PPA tenor' },
];

const FINANCE_OPTIONS = [
  {
    title: 'Power Purchase Agreement',
    tag: 'No CapEx',
    body: 'Amergy owns, builds, and operates the system. You buy the clean power at a fixed, below-utility rate.',
    rows: [
      { k: 'Upfront cost', v: '$0' },
      { k: 'Ownership',    v: 'Amergy Solar' },
      { k: 'Best for',     v: 'C&I hosts wanting savings from day one' },
    ],
  },
  {
    title: 'Solar Lease',
    tag: 'Fixed monthly',
    body: 'A predictable monthly payment for the rights to use the system, with maintenance bundled in.',
    rows: [
      { k: 'Upfront cost', v: '$0' },
      { k: 'Ownership',    v: 'Amergy Solar' },
      { k: 'Best for',     v: 'Hosts prioritizing budget certainty' },
    ],
  },
  {
    title: 'Direct Purchase / EPC',
    tag: 'Own the asset',
    body: 'Full turnkey EPC build with optional debt financing. You retain ITC, depreciation, and 100% of the savings.',
    rows: [
      { k: 'Upfront cost', v: 'CapEx or financed' },
      { k: 'Ownership',    v: 'You' },
      { k: 'Best for',     v: 'Tax-paying entities seeking max ROI' },
    ],
  },
];

const PROCESS = [
  {
    n: '01',
    title: 'Assessment',
    body: 'Site walk, utility-bill analysis, and shade study. We come back with a feasibility memo within two weeks.',
  },
  {
    n: '02',
    title: 'Proposal & Term Sheet',
    body: 'Sized system, projected savings, and a non-binding term sheet covering price, tenor, and key conditions.',
  },
  {
    n: '03',
    title: 'Engineering & Build',
    body: 'In-house engineering, procurement, permitting, interconnection, and construction managed end-to-end.',
  },
  {
    n: '04',
    title: 'Operate & Maintain',
    body: 'Remote monitoring, scheduled maintenance, and performance guarantees for the lifetime of the system.',
  },
];

const FAQ = [
  {
    q: 'What return profile do your investments typically target?',
    a: 'Unlevered project IRRs are sized to current market for operating C&I solar, with tax-equity and back-leverage structures available to enhance equity returns.',
  },
  {
    q: 'Who are typical off-takers on your PPAs?',
    a: 'Industrial manufacturers, cold-storage facilities, ice rinks, retail centers, and municipal community-solar subscriber pools across NJ, NY, and CA.',
  },
  {
    q: 'Do I qualify for the federal Investment Tax Credit (ITC)?',
    a: 'Most C&I direct-purchase customers qualify for the 30% ITC plus accelerated MACRS depreciation. Under a PPA or lease, Amergy claims those benefits and prices the savings into your rate.',
  },
  {
    q: 'What does the timeline look like from contract to PTO?',
    a: 'Typical C&I projects run six to twelve months from signed contract to permission-to-operate, depending on utility queue and equipment lead times.',
  },
  {
    q: 'Can you finance projects already in development?',
    a: 'Yes. We acquire and re-finance late-stage development assets, NTP-ready projects, and operating portfolios. Reach out via investor relations to share a teaser.',
  },
];

function StatValue({ value }) {
  const ref = useCounter(value, { mode: 'odometer', duration: 1.8 });
  return <div className="stat-card__value" ref={ref}>{value}</div>;
}

function FaqItem({ item, index }) {
  const [open, setOpen] = useState(false);
  return (
    <div className={`faq-item fx-item ${open ? 'is-open' : ''}`}>
      <button
        type="button"
        className="faq-item__head"
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}
      >
        <span className="faq-item__num">{String(index + 1).padStart(2, '0')}</span>
        <span className="faq-item__q">{item.q}</span>
        <span className="faq-item__plus" aria-hidden="true">
          <svg viewBox="0 0 24 24" fill="none">
            <line x1="4" y1="12" x2="20" y2="12" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
            <line x1="12" y1="4" x2="12" y2="20" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" className="faq-item__plus-v" />
          </svg>
        </span>
      </button>
      <div className="faq-item__panel">
        <div className="faq-item__panel-inner">
          <p>{item.a}</p>
        </div>
      </div>
    </div>
  );
}

function FinanceCard({ option }) {
  const tiltRef = useTiltCard({ max: 4, scale: 1 });
  return (
    <article className="finance-card fx-item has-tilt" ref={tiltRef}>
      <span className="finance-card__tag">{option.tag}</span>
      <h3 className="finance-card__title">{option.title}</h3>
      <p className="finance-card__body">{option.body}</p>
      <dl className="finance-card__rows">
        {option.rows.map((r) => (
          <div className="finance-card__row" key={r.k}>
            <dt>{r.k}</dt>
            <dd>{r.v}</dd>
          </div>
        ))}
      </dl>
      <span className="finance-card__glare" aria-hidden="true" />
    </article>
  );
}

export default function Investment() {
  const pathsRef       = useRevealMix({
    variants: ['slideRight', 'slideLeft'],
    stagger: 0.18,
  });

  const investGridRef  = useRevealMix({
    variants: ['blurIn', 'risingTide', 'unfold'],
    stagger: 0.16,
  });

  const investStatsRef = useScrollReveal({ variant: 'fadeUp', stagger: 0.1 });

  const financeTitleSplit  = useSplitWords();
  const financeTitleReveal = useScrollReveal({ variant: 'splitMask' });
  const financeGridRef     = useRevealMix({
    variants: ['slideRight', 'risingTide', 'slideLeft'],
    stagger: 0.14,
  });

  const processRef     = usePinnedSequence();

  const faqTitleSplit  = useSplitWords();
  const faqTitleReveal = useScrollReveal({ variant: 'staggerWords' });
  const faqListRef     = useScrollReveal({ variant: 'risingTide', stagger: 0.1, distance: 60 });

  const ctaRef         = useScrollReveal({ variant: 'scaleIn', distance: 60 });
  const ctaBtnRef      = useMagnetic({ strength: 0.35, radius: 140 });

  return (
    <main className="investment-page">
      <PageBanner
        bgImage="/images/portfolio/commercial_main.jpg"
        title="Investment & Project Finance"
        eyebrow="Capital & Financing"
        showImage={false}
        heroVariant="parallax"
        accent="brackets"
      >
        <p>
          Stable, contracted cash flows from operating solar assets &mdash; and
          no-capital-expense financing for the facilities that host them. One
          team, both sides of the deal.
        </p>
      </PageBanner>

      <section className="invest-paths-section page-section page-section--no-border">
        <div className="container">
          <div className="invest-paths reveal" ref={pathsRef}>
            {PATHS.map((p) => (
              <a className="invest-path-card fx-item" key={p.href} href={p.href}>
                <div className="invest-path-card__text">
                  <span className="invest-path-card__eyebrow">{p.eyebrow}</span>
                  <h3>{p.title}</h3>
                  <p>{p.body}</p>
                </div>
                <span className="invest-path-card__arrow" aria-hidden="true">&rarr;</span>
              </a>
            ))}
          </div>
        </div>
      </section>

      <section id="invest" className="invest-section page-section">
        <div className="container">
          <div className="section-head section-head--split">
            <div>
              <h2 className="section-head__title">
                A solar asset class, institutional in execution.
              </h2>
            </div>
            <p className="section-head__lead">
              We originate, develop, and operate distributed solar projects with
              the underwriting discipline of an infrastructure manager. Our
              pipeline spans community solar, C&amp;I rooftops, and ground-mount
              across three states.
            </p>
          </div>

          <div className="invest-grid reveal" ref={investGridRef}>
            {INVEST_PILLARS.map((p) => (
              <article className="invest-card fx-item" key={p.label}>
                <span className="invest-card__icon" aria-hidden="true">{p.icon}</span>
                <h3 className="invest-card__title">{p.label}</h3>
                <p className="invest-card__body">{p.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="invest-stats page-section page-section--inverse">
        <div className="container">
          <div className="stats-grid reveal" ref={investStatsRef}>
            {INVEST_STATS.map((s) => (
              <div className="stat-card stat-card--inverse fx-item" key={s.label}>
                <StatValue value={s.value} />
                <div className="stat-card__label">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="finance" className="finance-section page-section">
        <div className="container">
          <div className="section-head section-head--split reveal">
            <div>
              <h2 className="section-head__title" ref={mergeRefs(financeTitleSplit, financeTitleReveal)}>
                Solar on your facility, structured to fit your balance sheet.
              </h2>
            </div>
            <p className="section-head__lead">
              Three proven ways to put a system on your roof or land &mdash;
              with or without capital outlay. Pick the structure that matches
              your tax position and cash-flow priorities.
            </p>
          </div>

          <div className="finance-grid reveal reveal-delay-1" ref={financeGridRef}>
            {FINANCE_OPTIONS.map((opt) => (
              <FinanceCard key={opt.title} option={opt} />
            ))}
          </div>
        </div>
      </section>

      <section className="invest-process page-section page-section--soft">
        <div className="container">
          <div className="section-head section-head--split">
            <div>
              <h2 className="section-head__title">
                From first conversation to operating asset.
              </h2>
            </div>
            <p className="section-head__lead">
              A predictable four-step path, whether you&rsquo;re investing
              capital into our pipeline or hosting a system on your facility.
            </p>
          </div>

          <div className="process-pin-stage fx-pin-stage" ref={processRef}>
            <div className="fx-step-marker" aria-hidden="true">
              <div className="fx-step-marker__inner">
                {PROCESS.map((s) => (
                  <span className="fx-step-marker__digit" key={s.n}>{s.n}</span>
                ))}
              </div>
            </div>
            <ol className="process-list fx-step-track">
              {PROCESS.map((step) => (
                <li className="process-step fx-step" key={step.n}>
                  <span className="process-step__num">{step.n}</span>
                  <div className="process-step__body">
                    <h3>{step.title}</h3>
                    <p>{step.body}</p>
                  </div>
                  <span className="process-step__line" aria-hidden="true" />
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <section className="invest-faq page-section">
        <div className="container">
          <div className="section-head section-head--split reveal">
            <div>
              <h2 className="section-head__title" ref={mergeRefs(faqTitleSplit, faqTitleReveal)}>
                Answers we hear most.
              </h2>
            </div>
            <p className="section-head__lead">
              Quick takes on returns, timelines, and tax treatment. Need more
              detail? Investor Relations and our financing team are one click
              away.
            </p>
          </div>

          <div className="faq-list reveal reveal-delay-1" ref={faqListRef}>
            {FAQ.map((item, i) => (
              <FaqItem key={item.q} item={item} index={i} />
            ))}
          </div>
        </div>
      </section>

      <section className="invest-cta page-section page-section--inverse">
        <div className="container">
          <div className="invest-cta-row reveal" ref={ctaRef}>
            <div className="invest-cta-text">
              <h2>Ready to put capital &mdash; or solar &mdash; to work?</h2>
              <p>
                Tell us which side of the deal you&rsquo;re on and our team
                will be in touch within one business day.
              </p>
            </div>
            <div className="invest-cta-actions">
              <Link
                to="/contact-us#investor-relations"
                className="btn btn-yellow btn-bracket btn-aura"
                ref={ctaBtnRef}
              >
                Talk to Investor Relations
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
