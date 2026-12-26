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
    distances: 'Avstander',
    faq: 'Spørsmål',
    contact: 'Kontakt',
    whatsapp: 'WhatsApp',
    menu: 'Meny',
  },
  contactPanel: {
    open: 'Kontakt oss',
    call: 'Ring',
    callNorwegian: 'Ring på norsk',
    email: 'E-post',
    whatsappMessage: 'Hei Norbil, jeg vil gjerne spørre om en bil.',
    emailSubject: 'Forespørsel om leiebil',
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
    reviewOnGoogle: 'Gi oss en anmeldelse på Google',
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
    seatsCount: (count) => `${count} ${count === 1 ? 'sete' : 'seter'}`,
    bagsCount: (count) => `${count} ${count === 1 ? 'koffert' : 'kofferter'}`,
  },
  search: {
    title: 'Finn en bil',
    location: 'Hentested',
    locationPlaceholder: 'Velg hentested',
    from: 'Hentedato',
    to: 'Leveringsdato',
    submit: 'Vis biler',
    errors: {
      location: 'Velg hvor du henter bilen.',
      from: 'Velg en hentedato.',
      to: 'Velg en leveringsdato.',
      fromInPast: 'Hentedatoen har allerede vært.',
      returnBeforePickup: 'Leveringsdatoen må være etter hentedatoen.',
      tooShort: (days) => `Korteste leieperiode er ${days} dager.`,
    },
    result: (days, place) => `${days} dager fra ${place}. Velg en bil nedenfor.`,
  },
  carPage: {
    backToCars: 'Alle biler',
    includedTitle: 'Inkludert',
    included: ['Fri kjørelengde', 'Grunnforsikring (CDW)', 'Levering på flyplassen', 'Telefonhjelp døgnet rundt'],
    goodToKnowTitle: 'Greit å vite',
    deposit: 'Depositum',
    depositNone: 'Ingen',
    excess: 'Egenandel',
    excessText: (basic, full) => `${basic} med grunnforsikring, eller ${full} med full dekning`,
    fuel: 'Drivstoff',
    fuelPolicy: 'Full tank ut, full tank inn',
    driver: 'Sjåfør',
    driverRule: 'Minst 21 år, førerkort i minst 2 år',
    payment: 'Betaling',
    paymentRule: 'Ingenting nå; kort eller kontant ved henting',
    pricesTitle: 'Tillegg du kan velge',
    pricesNote: 'Du velger tillegg når du sender forespørselen.',
    fullCoverage: 'Full dekning',
    perDay: (price) => `${price} per dag`,
    perRental: (price) => `${price} per leieforhold`,
  },
  home: {
    hero: {
      title: 'Ta den vakre veien.',
      lede: 'Familiedrevet bilutleie i Montenegro, med henting på flyplassene i Podgorica og Tivat.',
      airports: 'Podgorica TGD · Tivat TIV',
      badge: 'Ingen depositum · Betal ved henting',
      imageAlt: 'Rijeka Crnojevića, Montenegro',
    },
    fleet: {
      eyebrow: 'Bilene våre',
      title: 'Våre biler. Laget for disse veiene.',
      lede: 'Små, økonomiske og tilpasset kjøringen her: trange gater i gamlebyene ved kysten, lange stigninger inn i landet.',
      partnerLabel: 'Partnerbiler',
      partnerText:
        'Trenger du noe annet, eller en bil midt i august? Vi ordner det gjennom partnere i Tivat og Podgorica, også uten depositum. Hvis en partner leverer bilen, får du vite det på forhånd.',
    },
    distances: {
      eyebrow: 'Landet er lite',
      title: 'Hele landet er en dagstur.',
      lede: 'Montenegro er 13 812 km². Fra parkeringen ved Tivat lufthavn kan du være ved Adriaterhavet, inne i et canyon eller over en isbresjø før lunsj. Derfor lønner det seg å leie bil her i stedet for å kjøpe turer.',
      fromTivat: 'Fra Tivat lufthavn',
      distance: 'Avstand',
      drive: 'Kjøretid',
      footnote:
        'Omtrentlig, i normal trafikk. I juli og august tar kystveien lengre tid — fergen Kamenari–Lepetane sparer omtrent en halvtime mot Herceg Novi.',
    },
    standard: {
      eyebrow: 'Norsk standard',
      title: 'Et nytt selskap, så alt står skriftlig.',
      lede: 'Vi viser deg heller vilkårene enn å finne på fem stjerner. Slik skal den norske halvdelen av navnet merkes i praksis.',
      items: [
        {
          title: 'Full pris skriftlig',
          text: 'Nettsiden viser en anslått pris. Før du betaler noe, sender vi full pris skriftlig, med avgifter.',
        },
        {
          title: 'Skriftlig før du betaler',
          text: 'Egenandel, drivstoffregler og betalingsvilkår kommer i bestillingsmailen, ikke ved skranken.',
        },
        {
          title: 'Service etter plan',
          text: 'Produsentens serviceintervaller, og servicehistorikk for hver bil.',
        },
        {
          title: 'Svar på ditt språk',
          text: 'Montenegrinsk, engelsk og norsk, fra familien som driver utleien.',
        },
      ],
    },
    concierge: {
      eyebrow: 'NORBIL Concierge · Inkludert i leien',
      title: 'Spør oss hvor vi ville dratt.',
      text: 'Fortell oss hvor dere bor og hva dere har lyst til å gjøre. Vi deler noen ideer og hjelper gjerne med å bestille. Restauranten, skipperen eller byrået betaler du direkte.',
      signature: 'Familien Drakić',
      contactNote: 'Send oss en melding når som helst for lokale tips. Trenger du rask hjelp med leiebilen, ring oss døgnet rundt.',
      button: 'Spør oss på WhatsApp',
      whatsappMessage: 'Hei! Vi vil gjerne ha noen lokale tips. Vi bor i: ',
    },
    faq: {
      eyebrow: 'Før du bestiller',
      title: 'Spørsmålene alle stiller.',
      lede: 'Alt som er verdt å vite før du bestiller. Lurer du fortsatt på noe? Bare spør.',
      border: {
        q: 'Kan jeg kjøre til Albania, Bosnia eller Kroatia?',
        a: (fee) =>
          `Ja. Si fra når du bestiller: for å krysse grensen trenger du en signert papirkontrakt med vårt stempel og et grønt kort, som vi gjør klart før overleveringen. Gebyr for grensepassering: ${fee}, én gang per leieforhold.`,
      },
      deposit: {
        q: 'Må jeg betale depositum?',
        a: 'Nei. Det er ikke depositum på noen bil.',
      },
      excess: {
        q: 'Hva med egenandel?',
        a: (min, max) =>
          `Alle biler har grunnforsikring med egenandel fra ${min} til ${max}, avhengig av bilen; hver bilside viser beløpet. Full dekning reduserer den til 0 €.`,
      },
      licence: {
        q: 'Hvilket førerkort trenger jeg?',
        a: 'Førerkortet må ha vært gyldig i minst to år, og sjåføren må være minst 21 år. Førerkort fra land utenfor EU: ta med internasjonalt førerkort i tillegg til ditt eget.',
      },
      payment: {
        q: 'Hvordan og når betaler jeg?',
        a: 'Ingenting når du reserverer. Kort eller kontant ved henting, mot en kontrakt du allerede har lest.',
      },
      cancel: {
        q: 'Kan jeg avbestille?',
        a: 'Ja, kostnadsfritt. Du betaler ingenting på forhånd, så det er ingenting å refundere. Gi oss beskjed så snart du kan.',
      },
      night: {
        q: 'Kan jeg hente bilen om natten?',
        a: 'Ja, uten ekstra kostnad. Gi oss flightnummeret ditt, så venter vi hvis flyet er forsinket.',
      },
      returnElsewhere: {
        q: 'Kan jeg levere bilen et annet sted?',
        a: 'Bilen leveres tilbake der du hentet den. Et annet leveringssted er gratis hvis vi avtaler det på forhånd.',
      },
      minimum: {
        q: 'Hva er korteste leieperiode?',
        a: (days) => `${days} dager.`,
      },
      fuel: {
        q: 'Hva med drivstoff?',
        a: 'Full tank ut, full tank inn. Fyll opp nær returstedet, så er det ingenting mer å gjøre opp.',
      },
    },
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
