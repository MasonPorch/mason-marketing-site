import { Reveal } from './Reveal'

const faqs = [
  {
    q: 'Who is Majol?',
    a: 'Majol is Mason and Joel — two co-founders building clean, phone-friendly websites for independent local businesses. You talk to us directly, not a ticket queue.',
  },
  {
    q: 'How much does a site cost?',
    a: 'Draft packages usually start around $750 for a focused starter site and about $1,450 for a local business pack. Care plans are listed as a draft monthly option. Final quotes depend on scope.',
  },
  {
    q: 'How long does it take?',
    a: 'Many starter projects land in a couple of weeks once we have your photos, hours, and services. Bigger packs take longer — we will give you a plain timeline before we start.',
  },
  {
    q: 'Do you only work in Indiana?',
    a: 'We have Northeast Indiana roots, and we work with independent shops across the US remotely.',
  },
  {
    q: 'Will this get me on Google?',
    a: 'We set up solid on-page SEO and local basics. Rankings still take a live domain, accurate business info, and time — we will not promise overnight #1 results.',
  },
  {
    q: 'What do you need from me?',
    a: 'Logo if you have one, photos, hours, services, and a way to reach you. We handle structure, polish, and making the site easy to use on a phone.',
  },
]

export function Faq() {
  return (
    <section id="faq" className="border-b border-line bg-paper py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <Reveal>
          <p className="text-sm font-bold uppercase tracking-[0.18em] text-terracotta">FAQ</p>
          <h2 className="mt-3 max-w-2xl font-display text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
            Straight answers before you call.
          </h2>
        </Reveal>
        <div className="mt-10 grid gap-4 md:grid-cols-2">
          {faqs.map((item, i) => (
            <Reveal key={item.q} delayMs={i * 50}>
              <article className="h-full rounded-2xl border border-line bg-cream p-6">
                <h3 className="font-display text-lg font-semibold text-ink">{item.q}</h3>
                <p className="mt-3 text-sm leading-relaxed text-ink-soft">{item.a}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}