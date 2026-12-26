import type { Dictionary } from '../types'

export const en: Dictionary = {
  meta: {
    siteDescription:
      'Family-run car rental in Montenegro with pick-up at Podgorica and Tivat airports.',
  },
  a11y: {
    skipToContent: 'Skip to content',
    mainNav: 'Main',
    language: 'Language',
    homeLabel: 'NORBIL home page',
  },
  nav: {
    cars: 'Cars',
    contact: 'Contact',
    whatsapp: 'WhatsApp',
  },
  footer: {
    contact: 'Contact',
    company: 'Company',
    phoneNorwegian: 'In Norwegian',
    taxId: 'Tax ID (PIB)',
    registrationNumber: 'Registration no.',
    country: 'Montenegro',
    terms: 'Terms',
    privacy: 'Privacy',
  },
  legal: {
    englishOnlyNote: null,
  },
  car: {
    orSimilar: 'or similar',
    fromPerDay: (price) => `From ${price} per day`,
    priceIsEstimate: 'Estimated price. We send you the full price before you book.',
    seats: 'Seats',
    bags: 'Bags',
    transmission: 'Transmission',
    fuel: 'Fuel',
  },
  home: {
    carsHeading: 'Cars',
  },
  notFound: {
    title: 'Page not found',
    text: 'This page does not exist or has moved.',
    backHome: 'Back to the home page',
  },
  carClasses: {
    city: 'City',
    compact: 'Compact',
    estate: 'Estate',
    family: 'Family',
    van: 'Van',
  },
  transmissions: {
    manual: 'Manual',
    automatic: 'Automatic',
  },
  fuels: {
    petrol: 'Petrol',
    diesel: 'Diesel',
  },
  carNotes: {
    'volkswagen-up': 'The narrow one. Old-town lanes, and parking in Budva in August.',
    'renault-clio': 'Cheapest to run. A fortnight on the coast without watching the fuel gauge.',
    'skoda-fabia': 'Small enough for the coast, and it swallows luggage.',
    'skoda-octavia': 'The comfortable one. Long days on the highway and the climb to Durmitor.',
    'volkswagen-touran': 'Room for the whole family and the luggage that comes with them.',
    'mercedes-vito': 'For larger families with more luggage.',
  },
  extras: {
    'additional-driver': 'Additional driver',
    'child-seat': 'Child seat',
    'border-crossing': 'Border crossing',
  },
  pickUpPoints: {
    podgorica: 'Podgorica Airport (TGD)',
    tivat: 'Tivat Airport (TIV)',
    kotor: 'Kotor',
    budva: 'Budva',
    hercegnovi: 'Herceg Novi',
  },
  destinations: {
    kotor: { name: 'Kotor', note: 'Old town, UNESCO bay' },
    budva: { name: 'Budva', note: 'Beaches, old town' },
    'sveti-stefan': { name: 'Sveti Stefan', note: 'The island village' },
    perast: { name: 'Perast', note: 'Stone town, two islets' },
    cetinje: { name: 'Cetinje', note: 'The old royal capital' },
    lovcen: { name: 'Lovćen', note: 'Njegoš mausoleum, 461 steps' },
    virpazar: { name: 'Virpazar', note: 'Skadar lake boats' },
    ostrog: { name: 'Ostrog', note: 'Monastery in the cliff' },
    zabljak: { name: 'Žabljak', note: 'Durmitor, Tara canyon' },
  },
}
