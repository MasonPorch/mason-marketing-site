import { useState, type FormEvent } from 'react'
import { brand } from '../lib/brand'
import { Reveal } from './Reveal'

type Status =
  | { kind: 'idle' }
  | { kind: 'loading' }
  | { kind: 'success'; message: string }
  | { kind: 'error'; errors: string[] }

export function Contact() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [message, setMessage] = useState('')
  const [status, setStatus] = useState<Status>({ kind: 'idle' })

  async function onSubmit(e: FormEvent) {
    e.preventDefault()
    setStatus({ kind: 'loading' })
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, message }),
      })
      const data = (await res.json()) as {
        ok?: boolean
        message?: string
        errors?: string[]
      }
      if (!res.ok || !data.ok) {
        setStatus({
          kind: 'error',
          errors: data.errors ?? ['Could not send. Please try again.'],
        })
        return
      }
      setStatus({
        kind: 'success',
        message: data.message ?? 'Thanks — message received.',
      })
      setName('')
      setEmail('')
      setMessage('')
    } catch {
      setStatus({
        kind: 'error',
        errors: [
          'Network error. Call or text, or email directly if this keeps happening.',
        ],
      })
    }
  }

  return (
    <section id="contact" className="border-b border-line bg-cream py-20 md:py-28">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 md:grid-cols-[0.9fr_1.1fr] md:px-8">
        <Reveal>
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-terracotta">
            Contact
          </p>
          <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
            Say hello — phone, text, email, or this form.
          </h2>
          <p className="mt-4 text-ink-soft">
            Prefer talking it out? Reach Mason or Joel directly. The form saves
            your note on this machine during local development.
          </p>

          <div className="mt-8 space-y-3">
            <a
              href={`tel:${brand.phoneTel}`}
              className="flex items-center justify-between rounded-2xl border border-line bg-paper px-5 py-4 transition hover:border-terracotta/40"
            >
              <span>
                <span className="block text-xs font-semibold uppercase tracking-wide text-ink-soft">
                  Call or SMS
                </span>
                <span className="mt-1 block font-display text-xl font-semibold text-ink">
                  {brand.phoneDisplay}
                </span>
              </span>
              <span className="text-sm font-semibold text-terracotta">Open →</span>
            </a>
            <a
              href={`mailto:${brand.email}`}
              className="flex items-center justify-between rounded-2xl border border-line bg-paper px-5 py-4 transition hover:border-terracotta/40"
            >
              <span>
                <span className="block text-xs font-semibold uppercase tracking-wide text-ink-soft">
                  Email
                </span>
                <span className="mt-1 block break-all font-display text-lg font-semibold text-ink">
                  {brand.email}
                </span>
              </span>
              <span className="text-sm font-semibold text-terracotta">Open →</span>
            </a>
          </div>
        </Reveal>

        <Reveal delayMs={90}>
          <form
            onSubmit={onSubmit}
            className="rounded-3xl border border-line bg-paper p-6 shadow-[0_20px_50px_-34px_rgba(15,28,46,0.5)] md:p-8"
            noValidate
          >
            <div className="grid gap-5">
              <label className="block">
                <span className="text-sm font-semibold text-ink">Name</span>
                <input
                  name="name"
                  autoComplete="name"
                  required
                  maxLength={100}
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="mt-2 w-full rounded-xl border border-line bg-cream px-4 py-3 text-ink outline-none ring-terracotta/30 transition focus:ring-2"
                  placeholder="Your name"
                />
              </label>
              <label className="block">
                <span className="text-sm font-semibold text-ink">Email</span>
                <input
                  name="email"
                  type="email"
                  autoComplete="email"
                  required
                  maxLength={254}
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="mt-2 w-full rounded-xl border border-line bg-cream px-4 py-3 text-ink outline-none ring-terracotta/30 transition focus:ring-2"
                  placeholder="you@business.com"
                />
              </label>
              <label className="block">
                <span className="text-sm font-semibold text-ink">Message</span>
                <textarea
                  name="message"
                  required
                  maxLength={4000}
                  rows={5}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className="mt-2 w-full resize-y rounded-xl border border-line bg-cream px-4 py-3 text-ink outline-none ring-terracotta/30 transition focus:ring-2"
                  placeholder="What do you need help with?"
                />
              </label>
            </div>

            <button
              type="submit"
              disabled={status.kind === 'loading'}
              className="mt-6 w-full rounded-full bg-ink px-5 py-3.5 text-sm font-semibold text-paper transition hover:bg-ink/90 disabled:cursor-wait disabled:opacity-70"
            >
              {status.kind === 'loading' ? 'Sending…' : 'Send message'}
            </button>

            {status.kind === 'success' && (
              <p
                className="mt-4 rounded-xl bg-teal/10 px-4 py-3 text-sm text-teal-deep"
                role="status"
              >
                {status.message}
              </p>
            )}
            {status.kind === 'error' && (
              <ul
                className="mt-4 space-y-1 rounded-xl bg-terracotta/10 px-4 py-3 text-sm text-terracotta-deep"
                role="alert"
              >
                {status.errors.map((err) => (
                  <li key={err}>{err}</li>
                ))}
              </ul>
            )}
          </form>
        </Reveal>
      </div>
    </section>
  )
}