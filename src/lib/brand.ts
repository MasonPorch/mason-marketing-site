export const brand = {
  name: 'Majol',
  legalLine: 'Majol - built by Mason & Joel',
  founders: [
    { name: 'Mason', role: 'Co-founder' },
    { name: 'Joel', role: 'Co-founder' },
  ],
  phoneDisplay: '(463) 209-2260',
  phoneTel: '+14632092260',
  email: 'masonmarketingg@gmail.com',
  tagline: 'Websites that get local businesses noticed.',
  shortPitch: 'Bold, clean sites for independent shops - built by Mason & Joel.',
  logoSrc: '/logo-majol.png',
} as const

export const navLinks = [
  { href: '#services', label: 'Services' },
  { href: '#how', label: 'How it works' },
  { href: '#pricing', label: 'Pricing' },
  { href: '#about', label: 'About' },
  { href: '#faq', label: 'FAQ' },
  { href: '#contact', label: 'Contact' },
] as const