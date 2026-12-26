// Company and contact details. These are public facts already published on the live site
// (Terms, footer and structured data). Used by the footer, the contact button, Terms and
// the JSON-LD schema, so they are written once here.

type Phone = {
  // E.164 format, for tel: links and structured data.
  readonly e164: string
  // How the number is written on the page.
  readonly display: string
}

export const company = {
  legalName: 'NORBIL DOO',
  brandName: 'Norbil',
  url: 'https://norbil.me',
  // Brand signature, next to the logo in the footer, emails and profiles.
  // The same English line on every language version: it is never translated.
  signature: 'Montenegro roads. Nordic standards.',
  foundingDate: '2026-07-01',
  // PIB, the Montenegrin tax identification number.
  taxId: '04405463',
  registrationNumber: '5-0137412/001',
  address: {
    street: 'Mojanska Ulica 51',
    locality: 'Mojanovići, Zeta',
    countryCode: 'ME',
  },
} as const

// Public review profiles. Tripadvisor is added once its business listing exists.
export const reviewProfiles = {
  google: 'https://g.page/r/CahcdiwT-DudEBM/review',
} as const

export const contact = {
  // Who answers the guests; signs the emails they get.
  person: 'Duško Drakić',
  email: 'booking@norbil.me',
  // Main line everywhere, also used for WhatsApp and the schema.
  phone: { e164: '+38267961062', display: '+382 67 961 062' },
  // Second line for guests who prefer Norwegian.
  phoneNorwegian: { e164: '+4796806265', display: '+47 968 06 265' },
  // wa.me expects the number without "+" or spaces.
  whatsapp: '38267961062',
} as const satisfies {
  person: string
  email: string
  phone: Phone
  phoneNorwegian: Phone
  whatsapp: string
}
