import { brand, navLinks } from '../lib/brand'

export function Footer() {
  const year = new Date().getFullYear()
  return (
    <footer className="bg-ink text-paper">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-14 md:grid-cols-[1.2fr_1fr] md:px-8">
        <div>
          <div className="flex items-center gap-3">
            <img
              src={brand.logoSrc}
              alt=""
              className="h-9 w-9 rounded-xl object-cover ring-1 ring-white/15"
            />
            <span className="font-display text-xl font-semibold tracking-tight">
              {brand.name}
            </span>
          </div>
          <p className="mt-4 max-w-md text-sm leading-relaxed text-paper/75">
            {brand.shortPitch} Northeast Indiana roots. Built by Mason &amp; Joel
            for independent shops across the US.
          </p>
          <div className="mt-6 space-y-2 text-sm">
            <a
              href={`tel:${brand.phoneTel}`}
              className="block font-semibold text-sun hover:underline"
            >
              {brand.phoneDisplay}
            </a>
            <a
              href={`mailto:${brand.email}`}
              className="block break-all text-paper/85 hover:underline"
            >
              {brand.email}
            </a>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-8">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-paper/50">
              On this page
            </p>
            <ul className="mt-4 space-y-2 text-sm">
              {navLinks.map((l) => (
                <li key={l.href}>
                  <a href={l.href} className="text-paper/80 hover:text-cream">
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-paper/50">
              Local focus
            </p>
            <p className="mt-4 text-sm leading-relaxed text-paper/75">
              Helping local businesses get found online — Bluffton / NE Indiana
              and small independents across the US.
            </p>
          </div>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-6xl flex-col gap-2 px-5 py-5 text-xs text-paper/50 md:flex-row md:items-center md:justify-between md:px-8">
          <p>
            © {year} {brand.name}. Built by Mason &amp; Joel.
          </p>
          <p>Built for clarity — not hype.</p>
        </div>
      </div>
    </footer>
  )
}