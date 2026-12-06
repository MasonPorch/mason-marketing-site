import cors from 'cors'
import express from 'express'
import fs from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const root = path.resolve(__dirname, '..')
const dataDir = path.join(root, 'data')
const messagesFile = path.join(dataDir, 'messages.json')
const PORT = Number(process.env.PORT) || 8787

type ContactBody = {
  name?: unknown
  email?: unknown
  message?: unknown
}

type StoredMessage = {
  id: string
  name: string
  email: string
  message: string
  createdAt: string
}

function isNonEmptyString(value: unknown, max: number): value is string {
  return typeof value === 'string' && value.trim().length > 0 && value.trim().length <= max
}

function isValidEmail(email: string): boolean {
  // Practical validation: not RFC-perfect, good enough for a contact form
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) && email.length <= 254
}

async function ensureStore(): Promise<StoredMessage[]> {
  await fs.mkdir(dataDir, { recursive: true })
  try {
    const raw = await fs.readFile(messagesFile, 'utf8')
    const parsed = JSON.parse(raw) as unknown
    return Array.isArray(parsed) ? (parsed as StoredMessage[]) : []
  } catch {
    await fs.writeFile(messagesFile, '[]\n', 'utf8')
    return []
  }
}

const app = express()
app.use(cors())
app.use(express.json({ limit: '32kb' }))

app.get('/api/health', (_req, res) => {
  res.json({ ok: true, service: 'mason-marketing-api' })
})

app.post('/api/contact', async (req, res) => {
  try {
    const body = req.body as ContactBody
    const name = isNonEmptyString(body.name, 100) ? body.name.trim() : null
    const email = isNonEmptyString(body.email, 254) ? body.email.trim() : null
    const message = isNonEmptyString(body.message, 4000) ? body.message.trim() : null

    const errors: string[] = []
    if (!name) errors.push('Name is required (max 100 characters).')
    if (!email) errors.push('Email is required.')
    else if (!isValidEmail(email)) errors.push('Please enter a valid email address.')
    if (!message) errors.push('Message is required (max 4000 characters).')

    if (errors.length > 0) {
      res.status(400).json({ ok: false, errors })
      return
    }

    const entry: StoredMessage = {
      id: crypto.randomUUID(),
      name: name!,
      email: email!,
      message: message!,
      createdAt: new Date().toISOString(),
    }

    const existing = await ensureStore()
    existing.push(entry)
    await fs.writeFile(messagesFile, JSON.stringify(existing, null, 2) + '\n', 'utf8')

    res.status(201).json({
      ok: true,
      message: 'Thanks: your note was saved. Mason will get back to you soon.',
      id: entry.id,
    })
  } catch (err) {
    console.error('contact error', err)
    res.status(500).json({
      ok: false,
      errors: ['Something went wrong saving your message. Please try again or email directly.'],
    })
  }
})

app.listen(PORT, () => {
  console.log(`Majol contact API listening on http://localhost:${PORT}`)
})
