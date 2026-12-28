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

// Copied by hand from the public Google profile. Check the numbers before each release and
// change the date with them.
export const googleRating = {
  score: 5,
  count: 16,
  checkedOn: '2026-12-26',
  url: 'https://www.google.com/maps/place/NORBIL+Rent+a+Car/@42.3676936,19.2457854,17z/data=!4m8!3m7!1s0x134de98d718b4965:0x9d3bf8132c765ca8!8m2!3d42.3676936!4d19.2457854!9m1!1b1!16s%2Fg%2F11zyv25m02',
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
