// Norwegian (Bokmål). Written for the site; a native speaker reviews it before or after launch.
import type { Dictionary } from '../types'

export const no: Dictionary = {
  meta: {
    siteDescription:
      'Familiedrevet bilutleie i Montenegro med henting på flyplassene i Podgorica og Tivat.',
  },
  a11y: {
    skipToContent: 'Hopp til innholdet',
    mainNav: 'Hovedmeny',
    language: 'Språk',
    homeLabel: 'NORBIL forside',
  },
  nav: {
    cars: 'Biler',
    contact: 'Kontakt',
    whatsapp: 'WhatsApp',
  },
  footer: {
    contact: 'Kontakt',
    company: 'Selskap',
    phoneNorwegian: 'På norsk',
    taxId: 'Skattenummer (PIB)',
    registrationNumber: 'Registreringsnr.',
    country: 'Montenegro',
    terms: 'Vilkår',
    privacy: 'Personvern',
  },
  legal: {
    englishOnlyNote: 'Denne teksten finnes foreløpig bare på engelsk.',
  },
  car: {
    orSimilar: 'eller lignende',
    fromPerDay: (price) => `Fra ${price} per dag`,
    priceIsEstimate: 'Anslått pris. Vi sender deg full pris før du bestiller.',
    seats: 'Seter',
    bags: 'Kofferter',
    transmission: 'Girkasse',
    fuel: 'Drivstoff',
  },
  home: {
    carsHeading: 'Biler',
  },
  notFound: {
    title: 'Fant ikke siden',
    text: 'Denne siden finnes ikke eller er flyttet.',
    backHome: 'Til forsiden',
  },
  carClasses: {
    city: 'Småbil',
    compact: 'Kompakt',
    estate: 'Stasjonsvogn',
    family: 'Familiebil',
    van: 'Minibuss',
  },
  transmissions: {
    manual: 'Manuell',
    automatic: 'Automat',
  },
  fuels: {
    petrol: 'Bensin',
    diesel: 'Diesel',
  },
  carNotes: {
    'volkswagen-up': 'Den smale. Trange gater i gamlebyen, og parkering i Budva i august.',
    'renault-clio': 'Billigst i drift. To uker langs kysten uten å følge med på drivstoffmåleren.',
    'skoda-fabia': 'Liten nok for kysten, og den sluker bagasje.',
    'skoda-octavia': 'Den komfortable. Lange dager på veien og stigningen opp til Durmitor.',
    'volkswagen-touran': 'Plass til hele familien og bagasjen som følger med.',
    'mercedes-vito': 'For større familier med mer bagasje.',
  },
  extras: {
    'additional-driver': 'Ekstra sjåfør',
    'child-seat': 'Barnesete',
    'border-crossing': 'Grensepassering',
  },
  pickUpPoints: {
    podgorica: 'Podgorica lufthavn (TGD)',
    tivat: 'Tivat lufthavn (TIV)',
    kotor: 'Kotor',
    budva: 'Budva',
    hercegnovi: 'Herceg Novi',
  },
  destinations: {
    kotor: { name: 'Kotor', note: 'Gamleby og en bukt på UNESCOs liste' },
    budva: { name: 'Budva', note: 'Strender og gamleby' },
    'sveti-stefan': { name: 'Sveti Stefan', note: 'Landsbyen på øya' },
    perast: { name: 'Perast', note: 'Steinby med to små øyer' },
    cetinje: { name: 'Cetinje', note: 'Den gamle kongelige hovedstaden' },
    lovcen: { name: 'Lovćen', note: 'Njegoš-mausoleet, 461 trinn' },
    virpazar: { name: 'Virpazar', note: 'Båtturer på Skadarsjøen' },
    ostrog: { name: 'Ostrog', note: 'Klosteret i fjellveggen' },
    zabljak: { name: 'Žabljak', note: 'Durmitor og Tara-canyonet' },
  },
}
