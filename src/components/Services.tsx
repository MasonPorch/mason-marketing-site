import { Reveal } from './Reveal'

const services = [
  {
    title: 'Website setup & refresh',
    body: 'New one-pagers or clean rebuilds of tired sites. Clear structure, readable type, contact paths that work, and hosting guidance you can understand.',
  },
  {
    title: 'Local visibility',
    body: 'Google Business Profile basics, consistent NAP details, and simple landing pages that help nearby customers find you without buying ads on day one.',
  },
  {
    title: 'Content that earns trust',
    body: 'Service pages, FAQs, and short updates written in plain language — so visitors know what you offer and how to reach you.',
  },
  {
    title: 'Light ongoing help',
    body: 'Monthly check-ins for small tweaks, seasonal offers, and keeping things from getting stale. Optional — only if you want it.',
  },
]

export function Services() {
  return (
    <section id="services" className="border-b border-line bg-cream py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <Reveal>
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-terracotta">
            Services
          </p>
          <h2 className="mt-3 max-w-2xl font-display text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
            Practical marketing work for real shops and independent owners.
          </h2>
          <p className="mt-4 max-w-2xl text-ink-soft">
            No retainers dressed up as magic. Each engagement starts with what
            you already have, what customers ask for, and what you can maintain.
          </p>
        </Reveal>

        <div className="mt-12 grid gap-5 sm:grid-cols-2">
          {services.map((item, i) => (
            <Reveal key={item.title} delayMs={i * 70}>
              <article className="h-full rounded-2xl border border-line bg-paper p-6 transition hover:border-clay md:p-7">
                <h3 className="font-display text-xl font-semibold text-ink">
                  {item.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-ink-soft">
                  {item.body}
                </p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}