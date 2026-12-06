import { useEffect, useState } from 'react'
import { brand, navLinks } from '../lib/brand'

export function Header() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled || open
          ? 'border-b border-line/80 bg-cream/95 shadow-sm backdrop-blur-md'
          : 'bg-transparent'
      }`}
    >
      <div className="border-b border-white/10 bg-ink text-paper">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-2 px-5 py-1.5 text-xs md:px-8">
          <span className="font-medium tracking-wide">Majol · Mason &amp; Joel</span>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
            <a href={`tel:${brand.phoneTel}`} className="font-semibold text-sun hover:underline">
              {brand.phoneDisplay}
            </a>
            <a href={`mailto:${brand.email}`} className="break-all hover:underline">
              {brand.email}
            </a>
          </div>
        </div>
      </div>

      <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-3 md:px-8">
        <a href="#top" className="flex items-center gap-3" aria-label="Majol home">
          <img
            src={brand.logoSrc}
            alt="Majol logo"
            className="h-10 w-10 rounded-xl object-cover shadow-sm ring-1 ring-line"
          />
          <span className="leading-tight">
            <span className="block font-display text-xl font-semibold tracking-tight text-ink">
              Majol
            </span>
            <span className="block text-[11px] font-semibold uppercase tracking-[0.14em] text-terracotta">
              Mason &amp; Joel
            </span>
          </span>
        </a>

        <nav className="hidden items-center gap-7 lg:flex" aria-label="Primary">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-ink-soft transition hover:text-ink"
            >
              {link.label}
            </a>
          ))}
          <a
            href="#contact"
            className="rounded-full bg-gradient-to-r from-terracotta to-terracotta-deep px-4 py-2 text-sm font-semibold text-cream shadow-md shadow-terracotta/25 transition hover:brightness-110"
          >
            Start a project
          </a>
        </nav>

        <button
          type="button"
          className="inline-flex rounded-lg border border-line bg-paper px-3 py-2 text-sm font-medium lg:hidden"
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? 'Close' : 'Menu'}
        </button>
      </div>

      {open && (
        <div className="border-t border-line bg-cream px-5 py-6 lg:hidden">
          <nav className="flex flex-col gap-4">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-base font-medium"
                onClick={() => setOpen(false)}
              >
                {link.label}
              </a>
            ))}
            <a
              href="#contact"
              className="rounded-full bg-terracotta px-4 py-3 text-center text-sm font-semibold text-cream"
              onClick={() => setOpen(false)}
            >
              Start a project
            </a>
          </nav>
        </div>
      )}
    </header>
  )
}