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
    distances: 'Distances',
    faq: 'FAQ',
    contact: 'Contact',
    whatsapp: 'WhatsApp',
    menu: 'Menu',
  },
  contactPanel: {
    open: 'Contact us',
    call: 'Call',
    callNorwegian: 'Call in Norwegian',
    email: 'Email',
    whatsappMessage: 'Hi Norbil, I would like to ask about a car.',
    emailSubject: 'Booking enquiry',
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
    reviewOnGoogle: 'Review us on Google',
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
    seatsCount: (count) => `${count} ${count === 1 ? 'seat' : 'seats'}`,
    bagsCount: (count) => `${count} ${count === 1 ? 'bag' : 'bags'}`,
  },
  carPage: {
    backToCars: 'All cars',
    includedTitle: 'Included',
    included: ['Unlimited mileage', 'Basic cover (CDW)', 'Airport delivery', '24/7 phone support'],
    goodToKnowTitle: 'Good to know',
    deposit: 'Deposit',
    depositNone: 'None',
    excess: 'Excess',
    excessText: (basic, full) => `${basic} with basic cover, or ${full} with full coverage`,
    fuel: 'Fuel',
    fuelPolicy: 'Full to full',
    driver: 'Driver',
    driverRule: '21 or over, licence held for 2 years',
    payment: 'Payment',
    paymentRule: 'Nothing now; card or cash at pick-up',
    pricesTitle: 'Optional extras',
    pricesNote: 'You choose extras when you send your request.',
    fullCoverage: 'Full coverage',
    perDay: (price) => `${price} per day`,
    perRental: (price) => `${price} per rental`,
  },
  home: {
    hero: {
      title: 'Take the scenic route.',
      lede: 'A family-run car rental in Montenegro, with pick-up at Podgorica and Tivat airports.',
      airports: 'Podgorica TGD · Tivat TIV',
      badge: 'No deposit · Pay at pick-up',
      imageAlt: 'Rijeka Crnojevića, Montenegro',
    },
    fleet: {
      eyebrow: 'Our fleet',
      title: 'Our cars. Made for these roads.',
      lede: 'Small, economical and suited to the driving here: narrow old-town lanes on the coast, long climbs inland.',
      partnerLabel: 'Partner fleet',
      partnerText:
        'Need something else, or a car in peak August? We arrange it through partner fleets in Tivat and Podgorica, also with no deposit. If a partner hands over the car, you know in advance.',
    },
    distances: {
      eyebrow: 'The country is small',
      title: 'The whole country is a day trip.',
      lede: 'Montenegro is 13 812 km². From the car park at Tivat airport you can be on the Adriatic, inside a canyon, or above a glacial lake before lunch. That is the reason to rent a car here rather than buy tours.',
      fromTivat: 'From Tivat airport',
      distance: 'Distance',
      drive: 'Drive',
      footnote:
        'Approximate, in normal traffic. July and August on the coast road add time — the Kamenari–Lepetane ferry saves roughly half an hour toward Herceg Novi.',
    },
    standard: {
      eyebrow: 'Norsk standard',
      title: 'A new company, so everything is written down.',
      lede: 'We would rather show you the terms than invent five stars. Here is what the Norwegian half of the name is supposed to mean in practice.',
      items: [
        {
          title: 'The full price in writing',
          text: 'The website shows an estimate. Before you pay anything, we send the full price in writing, taxes included.',
        },
        {
          title: 'In writing before you pay',
          text: 'Excess, fuel policy and payment terms arrive in the booking email, not at the counter.',
        },
        {
          title: 'Serviced on schedule',
          text: 'Manufacturer intervals and service records kept for every car.',
        },
        {
          title: 'Answers in your language',
          text: 'Montenegrin, English and Norwegian, from the family that runs the rentals.',
        },
      ],
    },
    concierge: {
      eyebrow: 'NORBIL Concierge · Included with your rental',
      title: 'Ask us where we’d go.',
      text: 'Tell us where you’re staying and what you feel like doing. We’ll share a few ideas and, if you’d like, help you book. You pay the restaurant, skipper or agency directly.',
      signature: 'The Drakić family',
      contactNote: 'Message us anytime for local tips. For urgent help with your rental, call us 24/7.',
      button: 'Ask us on WhatsApp',
      whatsappMessage: 'Hi! We would love a few local tips. We are staying in: ',
    },
    faq: {
      eyebrow: 'Before you book',
      title: 'The questions everyone asks.',
      lede: 'Everything worth knowing before you book. Still unsure about something? Just ask.',
      border: {
        q: 'Can I drive into Albania, Bosnia or Croatia?',
        a: (fee) =>
          `Yes. Tell us when you book: crossing a border needs a signed paper contract with our stamp and a green card, which we prepare before handover. Cross-border fee: ${fee}, once per rental.`,
      },
      deposit: {
        q: 'Is there a deposit?',
        a: 'No. There is no deposit on any car.',
      },
      excess: {
        q: 'What about excess?',
        a: (min, max) =>
          `Every car has basic cover with an excess of ${min} to ${max}, depending on the car; each car page shows its amount. Full coverage reduces it to €0.`,
      },
      licence: {
        q: 'What licence do I need?',
        a: 'Held for at least two years, and the driver must be 21 or over. Non-EU licences: bring an international permit alongside your own.',
      },
      payment: {
        q: 'How and when do I pay?',
        a: 'Nothing when you reserve. Card or cash at pick-up, against a contract you have already read.',
      },
      cancel: {
        q: 'Can I cancel?',
        a: 'Yes, free of charge. You pay nothing in advance, so there is nothing to refund. Just let us know as soon as you can.',
      },
      night: {
        q: 'Can I pick up the car at night?',
        a: 'Yes, at no extra charge. Give us your flight number and we wait if your flight is late.',
      },
      returnElsewhere: {
        q: 'Can I return the car somewhere else?',
        a: 'The car goes back to where you collected it. Another return point is free if we agree it in advance.',
      },
      minimum: {
        q: 'What is the shortest rental?',
        a: (days) => `${days} days.`,
      },
      fuel: {
        q: 'What about fuel?',
        a: 'Full to full. Refuel near the return point and there is nothing left to settle.',
      },
    },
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
