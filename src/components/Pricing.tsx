import { Reveal } from './Reveal'

const packages = [
  {
    name: 'Starter site',
    price: '$750',
    note: 'DRAFT — editable',
    blurb: 'A focused one-page site: services, about, contact, and mobile-friendly layout.',
    includes: [
      'Up to 1 page (or simple multi-section SPA)',
      'Contact form + phone/email CTAs',
      'Basic on-page SEO setup',
      'One revision round',
    ],
    highlight: false,
  },
  {
    name: 'Local business pack',
    price: '$1,450',
    note: 'DRAFT — editable',
    blurb: 'Best for shops that need a few clear pages and local search basics.',
    includes: [
      'Up to 5 pages',
      'Google Business Profile checklist',
      'Service + location copy drafting',
      'Two revision rounds',
    ],
    highlight: true,
  },
  {
    name: 'Care plan',
    price: '$175/mo',
    note: 'DRAFT — editable',
    blurb: 'Light monthly help after launch — updates, seasonal offers, small fixes.',
    includes: [
      'Up to 2 hours of changes / month',
      'Priority reply by text or email',
      'Content tweaks & image swaps',
      'Cancel anytime',
    ],
    highlight: false,
  },
]

export function Pricing() {
  return (
    <section id="pricing" className="border-b border-line bg-cream py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <Reveal>
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-terracotta">
            Pricing
          </p>
          <h2 className="mt-3 max-w-2xl font-display text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
            Draft packages — numbers you can edit before you quote.
          </h2>
          <p className="mt-4 max-w-2xl text-ink-soft">
            These are starting points, not locked rates. Final quotes depend on
            scope. Prices below are clearly marked as drafts so you can revise
            them in the code or on a call.
          </p>
        </Reveal>

        <div className="mt-12 grid gap-5 lg:grid-cols-3">
          {packages.map((pkg, i) => (
            <Reveal key={pkg.name} delayMs={i * 70}>
              <article
                className={`flex h-full flex-col rounded-2xl border p-6 md:p-7 ${
                  pkg.highlight
                    ? 'border-terracotta/40 bg-paper shadow-[0_18px_40px_-28px_rgba(255,90,54,0.45)]'
                    : 'border-line bg-paper'
                }`}
              >
                <div className="flex items-start justify-between gap-3">
                  <h3 className="font-display text-xl font-semibold text-ink">
                    {pkg.name}
                  </h3>
                  <span className="rounded-full bg-ink/5 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wide text-ink-soft">
                    {pkg.note}
                  </span>
                </div>
                <p className="mt-4 font-display text-4xl font-semibold tracking-tight text-ink">
                  {pkg.price}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-ink-soft">{pkg.blurb}</p>
                <ul className="mt-6 flex-1 space-y-2.5 text-sm text-ink-soft">
                  {pkg.includes.map((line) => (
                    <li key={line} className="flex gap-2">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-terracotta" />
                      {line}
                    </li>
                  ))}
                </ul>
                <a
                  href="#contact"
                  className={`mt-8 inline-flex justify-center rounded-full px-4 py-3 text-sm font-semibold transition ${
                    pkg.highlight
                      ? 'bg-terracotta text-cream hover:bg-terracotta-deep'
                      : 'border border-line bg-cream text-ink hover:border-ink/30'
                  }`}
                >
                  Ask about this package
                </a>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}