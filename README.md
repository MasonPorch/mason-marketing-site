# Majol website

Marketing site for Majol, a small web design business I started with my friend Joel. We build websites for local businesses, and this is the site that explains what we do and lets people get in touch.

## Features

- Single-page layout with services, how it works, pricing, about, FAQ and contact sections
- Scroll reveal animations using a small `IntersectionObserver` hook
- Contact form that posts to a small Express API (`/api/contact`) with server-side validation
- SEO basics: meta tags, Open Graph image, JSON-LD, sitemap and robots.txt
- Responsive, with a skip link and labeled form fields for accessibility

## Tech

- React 19 and TypeScript
- Vite
- Tailwind CSS 4
- Express 5 (contact API, run with tsx)
- oxlint

## Running locally

```bash
npm install
npm run dev
```

This starts the Vite dev server (usually http://localhost:5173) and the API on port 8787 together.

Other scripts:

- `npm run build` type-checks and builds to `dist/`
- `npm run preview` serves the production build
- `npm start` runs only the API
- `npm run lint` runs oxlint

Contact form submissions are saved to `data/messages.json`, which is gitignored.

## Deploying

The front end is static, so `dist/` can go on Netlify, Vercel or Cloudflare Pages. The contact API needs a Node host. Swap `example.com` in `index.html` and `public/sitemap.xml` for the real domain.
