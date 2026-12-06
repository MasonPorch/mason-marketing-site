import { brand } from '../lib/brand'
import { Reveal } from './Reveal'

export function Hero() {
  return (
    <section
      id="top"
      className="relative overflow-hidden border-b border-line bg-gradient-to-b from-cream via-paper to-paper-deep/60"
    >
      <div className="pointer-events-none absolute -right-20 top-16 h-80 w-80 rounded-full bg-terracotta/25 glow-orb" />
      <div className="pointer-events-none absolute -left-10 bottom-0 h-64 w-64 rounded-full bg-teal/20 glow-orb" />
      <div className="pointer-events-none absolute right-1/3 top-1/2 h-40 w-40 rounded-full bg-sun/30 glow-orb" />

      <div className="mx-auto grid max-w-6xl gap-12 px-5 pb-20 pt-32 md:grid-cols-[1.15fr_0.85fr] md:px-8 md:pb-28 md:pt-40">
        <Reveal>
          <p className="mb-4 inline-flex items-center gap-2 rounded-full border border-terracotta/20 bg-paper/80 px-3 py-1 text-xs font-bold uppercase tracking-[0.16em] text-terracotta-deep">
            <span className="h-2 w-2 rounded-full bg-teal" />
            Mason &amp; Joel · Majol
          </p>
          <h1 className="font-display text-4xl font-semibold leading-[1.08] tracking-tight text-ink text-balance sm:text-5xl lg:text-6xl">
            Websites that feel alive — and get people through your door.
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-ink-soft">
            {brand.tagline} We build clear, colorful sites for independent local
            businesses — the kind customers trust on a phone in ten seconds.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href="#contact"
              className="rounded-full bg-gradient-to-r from-terracotta to-terracotta-deep px-6 py-3 text-sm font-semibold text-paper shadow-lg shadow-terracotta/30 transition hover:brightness-110"
            >
              Start a project
            </a>
            <a
              href={`tel:${brand.phoneTel}`}
              className="rounded-full border-2 border-ink/15 bg-paper/90 px-6 py-3 text-sm font-semibold text-ink transition hover:border-teal hover:text-teal-deep"
            >
              Call / text {brand.phoneDisplay}
            </a>
          </div>
          <p className="mt-5 text-sm font-medium text-ink-soft">
            Two founders. One inbox. No fake case studies.
          </p>
        </Reveal>

        <Reveal delayMs={120} className="self-end">
          <div className="rounded-3xl border border-line bg-paper/95 p-6 shadow-[0_24px_60px_-28px_rgba(15,28,46,0.45)] backdrop-blur md:p-8">
            <div className="mb-6 flex items-center justify-between border-b border-line pb-4">
              <span className="font-display text-xl font-semibold text-ink">Why Majol</span>
              <span className="rounded-full bg-teal/15 px-3 py-1 text-xs font-bold uppercase tracking-wide text-teal-deep">
                Local first
              </span>
            </div>
            <ul className="space-y-4 text-sm leading-relaxed text-ink-soft">
              <li className="flex gap-3">
                <span className="mt-1 h-2.5 w-2.5 shrink-0 rounded-full bg-terracotta" />
                Sites that load fast and look sharp on a phone
              </li>
              <li className="flex gap-3">
                <span className="mt-1 h-2.5 w-2.5 shrink-0 rounded-full bg-teal" />
                Copy that sounds like a real owner — not a brochure robot
              </li>
              <li className="flex gap-3">
                <span className="mt-1 h-2.5 w-2.5 shrink-0 rounded-full bg-sun" />
                You talk to Mason &amp; Joel — not a ticket queue
              </li>
              <li className="flex gap-3">
                <span className="mt-1 h-2.5 w-2.5 shrink-0 rounded-full bg-ink" />
                Built for shops, salons, trades, cafes — independents
              </li>
            </ul>
          </div>
        </Reveal>
      </div>
    </section>
  )
}