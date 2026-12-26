// Polish. Written for the site; a native speaker reviews it. /pl is published in R1.1.
import type { Dictionary } from '../types'

export const pl: Dictionary = {
  meta: {
    siteDescription:
      'Rodzinna wypożyczalnia samochodów w Czarnogórze z odbiorem na lotniskach w Podgoricy i Tivacie.',
  },
  a11y: {
    skipToContent: 'Przejdź do treści',
    mainNav: 'Menu główne',
    language: 'Język',
    homeLabel: 'Strona główna NORBIL',
  },
  nav: {
    cars: 'Samochody',
    contact: 'Kontakt',
    whatsapp: 'WhatsApp',
  },
  footer: {
    contact: 'Kontakt',
    company: 'Firma',
    phoneNorwegian: 'Po norwesku',
    taxId: 'Numer podatkowy (PIB)',
    registrationNumber: 'Nr rejestrowy',
    country: 'Czarnogóra',
    terms: 'Regulamin',
    privacy: 'Prywatność',
  },
  legal: {
    englishOnlyNote: 'Ten tekst jest na razie dostępny tylko po angielsku.',
  },
  car: {
    orSimilar: 'lub podobny',
    fromPerDay: (price) => `Od ${price} za dzień`,
    priceIsEstimate: 'Cena szacunkowa. Pełną cenę wyślemy przed rezerwacją.',
    seats: 'Miejsca',
    bags: 'Bagaże',
    transmission: 'Skrzynia biegów',
    fuel: 'Paliwo',
  },
  home: {
    carsHeading: 'Samochody',
  },
  notFound: {
    title: 'Nie znaleziono strony',
    text: 'Ta strona nie istnieje lub została przeniesiona.',
    backHome: 'Wróć na stronę główną',
  },
  carClasses: {
    city: 'Miejski',
    compact: 'Kompaktowy',
    estate: 'Kombi',
    family: 'Rodzinny',
    van: 'Bus',
  },
  transmissions: {
    manual: 'Manualna',
    automatic: 'Automatyczna',
  },
  fuels: {
    petrol: 'Benzyna',
    diesel: 'Diesel',
  },
  carNotes: {
    'volkswagen-up': 'Ten wąski. Uliczki starego miasta i parkowanie w Budvie w sierpniu.',
    'renault-clio': 'Najtańszy w utrzymaniu. Dwa tygodnie na wybrzeżu bez zerkania na wskaźnik paliwa.',
    'skoda-fabia': 'Dość mały na wybrzeże, a zmieści sporo bagażu.',
    'skoda-octavia': 'Ten wygodny. Długie dni w trasie i podjazd na Durmitor.',
    'volkswagen-touran': 'Miejsce dla całej rodziny i bagażu, który z nią jedzie.',
    'mercedes-vito': 'Dla większych rodzin z większym bagażem.',
  },
  extras: {
    'additional-driver': 'Dodatkowy kierowca',
    'child-seat': 'Fotelik dziecięcy',
    'border-crossing': 'Przekroczenie granicy',
  },
  pickUpPoints: {
    podgorica: 'Lotnisko Podgorica (TGD)',
    tivat: 'Lotnisko Tivat (TIV)',
    kotor: 'Kotor',
    budva: 'Budva',
    hercegnovi: 'Herceg Novi',
  },
  destinations: {
    kotor: { name: 'Kotor', note: 'Stare miasto, zatoka z listy UNESCO' },
    budva: { name: 'Budva', note: 'Plaże, stare miasto' },
    'sveti-stefan': { name: 'Sveti Stefan', note: 'Wioska na wyspie' },
    perast: { name: 'Perast', note: 'Kamienne miasteczko, dwie wysepki' },
    cetinje: { name: 'Cetinje', note: 'Dawna stolica królewska' },
    lovcen: { name: 'Lovćen', note: 'Mauzoleum Njegoša, 461 stopni' },
    virpazar: { name: 'Virpazar', note: 'Rejsy łodzią po Jeziorze Szkoderskim' },
    ostrog: { name: 'Ostrog', note: 'Klasztor w skale' },
    zabljak: { name: 'Žabljak', note: 'Durmitor, kanion Tary' },
  },
}
