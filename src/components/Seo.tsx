import { useEffect } from 'react'
import { brand } from '../lib/brand'

const SITE_URL =
  (import.meta.env.VITE_SITE_URL as string | undefined)?.replace(/\/$/, '') ||
  'https://www.example.com'

const TITLE = 'Majol | Websites that get local businesses noticed'
const DESCRIPTION =
  'Majol is Mason & Joel — bold, clean websites for independent US small businesses. Northeast Indiana roots. Call (463) 209-2260.'

export function Seo() {
  useEffect(() => {
    document.title = TITLE

    const upsertMeta = (
      attr: 'name' | 'property',
      key: string,
      content: string,
    ) => {
      let el = document.head.querySelector<HTMLMetaElement>(
        `meta[${attr}="${key}"]`,
      )
      if (!el) {
        el = document.createElement('meta')
        el.setAttribute(attr, key)
        document.head.appendChild(el)
      }
      el.content = content
    }

    const upsertLink = (rel: string, href: string) => {
      let el = document.head.querySelector<HTMLLinkElement>(`link[rel="${rel}"]`)
      if (!el) {
        el = document.createElement('link')
        el.rel = rel
        document.head.appendChild(el)
      }
      el.href = href
    }

    upsertMeta('name', 'description', DESCRIPTION)
    upsertMeta('name', 'author', brand.name)
    upsertMeta(
      'name',
      'robots',
      'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1',
    )
    upsertMeta('name', 'theme-color', '#0f1c2e')
    upsertMeta('name', 'geo.region', 'US-IN')
    upsertMeta('name', 'geo.placename', 'Bluffton, Indiana')

    upsertMeta('property', 'og:type', 'website')
    upsertMeta('property', 'og:site_name', brand.name)
    upsertMeta('property', 'og:title', TITLE)
    upsertMeta('property', 'og:description', DESCRIPTION)
    upsertMeta('property', 'og:url', SITE_URL + '/')
    upsertMeta('property', 'og:locale', 'en_US')
    upsertMeta('property', 'og:image', SITE_URL + '/og.png')

    upsertMeta('name', 'twitter:card', 'summary_large_image')
    upsertMeta('name', 'twitter:title', TITLE)
    upsertMeta('name', 'twitter:description', DESCRIPTION)
    upsertMeta('name', 'twitter:image', SITE_URL + '/og.png')

    upsertLink('canonical', SITE_URL + '/')

    const schema = {
      '@context': 'https://schema.org',
      '@type': ['LocalBusiness', 'ProfessionalService'],
      name: brand.name,
      description: DESCRIPTION,
      url: SITE_URL + '/',
      telephone: brand.phoneTel,
      email: brand.email,
      image: SITE_URL + '/og.png',
      areaServed: [
        { '@type': 'AdministrativeArea', name: 'Northeast Indiana' },
        { '@type': 'City', name: 'Bluffton' },
        { '@type': 'Country', name: 'United States' },
      ],
      priceRange: '$$',
      sameAs: [],
      contactPoint: {
        '@type': 'ContactPoint',
        telephone: brand.phoneTel,
        email: brand.email,
        contactType: 'customer service',
        availableLanguage: 'English',
      },
    }

    let script = document.getElementById('jsonld-local') as HTMLScriptElement | null
    if (!script) {
      script = document.createElement('script')
      script.type = 'application/ld+json'
      script.id = 'jsonld-local'
      document.head.appendChild(script)
    }
    script.textContent = JSON.stringify(schema)
  }, [])

  return null
}

export { SITE_URL, TITLE, DESCRIPTION }