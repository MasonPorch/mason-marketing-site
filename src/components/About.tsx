import { Reveal } from './Reveal'
import { brand } from '../lib/brand'

export function About() {
  return (
    <section
      id="about"
      className="border-b border-line bg-gradient-to-b from-paper to-teal/10 py-20 md:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <Reveal>
          <p className="text-sm font-bold uppercase tracking-[0.18em] text-terracotta">
            The team
          </p>
          <h2 className="mt-3 max-w-2xl font-display text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
            Majol is Mason &amp; Joel — two people, one craft.
          </h2>
        </Reveal>

        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {brand.founders.map((person, i) => (
            <Reveal key={person.name} delayMs={i * 80}>
              <article className="rounded-3xl border border-line bg-paper p-6 shadow-sm md:p-8">
                <div
                  className={`mb-4 flex h-14 w-14 items-center justify-center rounded-2xl text-lg font-bold text-paper ${
                    i === 0
                      ? 'bg-gradient-to-br from-terracotta to-sun'
                      : 'bg-gradient-to-br from-teal to-ink'
                  }`}
                >
                  {person.name.slice(0, 1)}
                </div>
                <h3 className="font-display text-2xl font-semibold text-ink">
                  {person.name}
                </h3>
                <p className="mt-1 text-sm font-semibold uppercase tracking-wide text-teal-deep">
                  {person.role}
                </p>
                <p className="mt-4 leading-relaxed text-ink-soft">
                  {i === 0
                    ? 'Design, structure, and the words customers actually read. Obsessed with sites that feel personal without looking homemade.'
                    : 'Build quality, polish, and making sure the tech stays invisible — so owners can focus on the business, not the backend.'}
                </p>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal delayMs={120}>
          <p className="mt-10 max-w-3xl text-base leading-relaxed text-ink-soft">
            We are early-stage on purpose: you work with us directly, timelines
            stay honest, and we will not invent logos or metrics to look bigger
            than we are. If you need a giant agency, we will tell you. If you
            need a sharp local site and humans who answer — that is Majol.
          </p>
          <p className="mt-4">
            <a
              href={`tel:${brand.phoneTel}`}
              className="font-semibold text-terracotta underline-offset-4 hover:underline"
            >
              {brand.phoneDisplay}
            </a>
            <span className="mx-2 text-line">·</span>
            <a
              href={`mailto:${brand.email}`}
              className="font-semibold text-teal-deep underline-offset-4 hover:underline"
            >
              {brand.email}
            </a>
          </p>
        </Reveal>
      </div>
    </section>
  )
}