import { Reveal } from './Reveal'

const steps = [
  {
    n: '01',
    title: 'Talk it through',
    body: 'A short call or text about what you sell, who you serve, and what feels broken online right now.',
  },
  {
    n: '02',
    title: 'Agree on a clear scope',
    body: 'You get a plain-English outline: pages, timeline, draft price, and what we need from you (photos, hours, offers).',
  },
  {
    n: '03',
    title: 'Build and revise',
    body: 'We draft the site or updates, you review on your phone, and we tighten copy until it sounds like your business.',
  },
  {
    n: '04',
    title: 'Launch and hand off',
    body: 'Go live with hosting notes you can keep. Optional light monthly help if you want ongoing tweaks.',
  },
]

export function HowItWorks() {
  return (
    <section id="how" className="border-b border-line bg-paper-deep/40 py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <Reveal>
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-terracotta">
            How it works
          </p>
          <h2 className="mt-3 max-w-2xl font-display text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
            A simple path from first hello to a site you can own.
          </h2>
        </Reveal>

        <ol className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {steps.map((step, i) => (
            <Reveal key={step.n} delayMs={i * 60}>
              <li className="h-full rounded-2xl border border-line bg-cream p-6">
                <span className="font-display text-sm font-semibold text-terracotta">
                  {step.n}
                </span>
                <h3 className="mt-3 font-display text-xl font-semibold text-ink">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-soft">{step.body}</p>
              </li>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  )
}