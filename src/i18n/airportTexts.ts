// The text of the airport pages in each language. It is separate from the dictionaries because
// those are loaded in the browser too, and these pages are rendered on the server.
// The facts were approved by Dusko (26 and 27 December 2026). Amounts come from the data.

import type { AirportId } from '@/data/airports'
import type { Locale } from './locales'

export type AirportText = {
  // The link to the page, for the footer.
  readonly linkText: string
  readonly metaTitle: string
  readonly metaDescription: string
  readonly title: string
  readonly lede: (price: string) => string
  readonly trust: readonly string[]
  // The place in the drawing, so nobody takes it for the airport.
  readonly picture: { readonly place: string; readonly alt: string }
  readonly pickUp: { readonly title: string; readonly steps: readonly { readonly title: string; readonly text: string }[] }
  readonly dropOff: { readonly title: string; readonly text: string }
  readonly deposit: { readonly title: string; readonly text: (excess: string) => string }
  readonly roads: { readonly title: string; readonly text: string }
  readonly carsTitle: string
  readonly questionsTitle: string
  readonly questions: (facts: { hours: number; borderFee: string; price: string }) => readonly { readonly q: string; readonly a: string }[]
}

export const airportTexts: Record<AirportId, Record<Locale, AirportText>> = {
  podgorica: {
    en: {
      linkText: 'Car rental Podgorica Airport',
      metaTitle: 'Car Rental Podgorica Airport, No Deposit',
      metaDescription:
        'Rent a car at Podgorica Airport with no deposit and no credit card needed. We meet you at arrivals, wait if your flight is late, and you pay at pick-up.',
      title: 'Car rental at Podgorica Airport, no deposit',
      lede: (price) => `From ${price} a day. No deposit, no credit card needed, and nothing to pay until you have the car.`,
      picture: { place: 'Tara Canyon', alt: 'Illustration of a copper Volkswagen Touran on the road by the Tara bridge' },
      trust: ['Podgorica TGD', 'Day and night', 'Free cancellation'],
      pickUp: {
        title: 'How pick-up works',
        steps: [
          { title: 'We are there when you land.', text: 'Look for the NORBIL sign. Someone from the family meets you in person.' },
          { title: 'Late flight? We wait.', text: 'Give us your flight number and we follow your arrival. Night pick-up costs nothing extra.' },
          { title: 'A few minutes and you are off.', text: 'We send you the contract in advance. The car is in the car park in front of the terminal, and we pay the parking.' },
        ],
      },
      dropOff: {
        title: 'Returning the car',
        text: 'Bring it back to the same place. We meet you there and cover the parking. Refuel before you arrive: Čelebić Petrol and FAB Petrol are both 2 to 3 km from the terminal. Another return point is free if we agree it in advance.',
      },
      deposit: {
        title: 'No deposit means no deposit',
        text: (excess) => `We do not block money on your card. You pay for the rental at pick-up, by card or in cash. Basic cover is included; each car has an excess, which applies only if the car is damaged. Full coverage reduces it to ${excess}.`,
      },
      roads: { title: 'Where the road goes from here', text: 'Podgorica is the better start for the lake, the monastery and the mountains.' },
      carsTitle: 'Cars you can pick up here',
      questionsTitle: 'Questions about Podgorica Airport',
      questions: ({ hours, borderFee, price }) => [
        {
          q: 'Is car hire at Podgorica Airport cheap?',
          a: `With us it starts from ${price} a day. Basic cover, unlimited mileage and airport delivery are included. There is no deposit, and night pick-up costs nothing extra.`,
        },
        { q: 'Can I pick up the car at night?', a: 'Yes, at no extra charge.' },
        { q: 'Do I need a credit card?', a: 'No. You can pay by debit card or in cash.' },
        { q: 'How early should I book?', a: `At least ${hours} hours ahead. If you need a car sooner, message us on WhatsApp.` },
        { q: 'Can I drive to Albania, Bosnia, Croatia or Serbia?', a: `Yes. Tell us when you book, so we can prepare the papers. The fee is ${borderFee} per rental.` },
        { q: 'Do the cars have winter tyres?', a: 'Yes, from 15 November to 1 April.' },
      ],
    },
    no: {
      linkText: 'Leiebil Podgorica flyplass',
      metaTitle: 'Leiebil Podgorica flyplass uten depositum',
      metaDescription:
        'Lei bil på Podgorica flyplass uten depositum. Du trenger ikke kredittkort. Vi møter deg ved ankomst, venter hvis flyet er forsinket, og du betaler ved henting.',
      title: 'Leiebil på Podgorica flyplass, uten depositum',
      lede: (price) => `Fra ${price} per dag. Uten depositum, uten krav om kredittkort, og du betaler ingenting før du får bilen.`,
      picture: { place: 'Tara-canyonet', alt: 'Illustrasjon av en kobberfarget Volkswagen Touran på veien ved Tara-broen' },
      trust: ['Podgorica TGD', 'Dag og natt', 'Gratis avbestilling'],
      pickUp: {
        title: 'Slik henter du bilen',
        steps: [
          { title: 'Vi er der når du lander.', text: 'Se etter NORBIL-skiltet. En fra familien møter deg personlig.' },
          { title: 'Forsinket fly? Vi venter.', text: 'Gi oss flightnummeret, så følger vi med på ankomsten. Henting om natten koster ikke ekstra.' },
          { title: 'Noen minutter, så er du på vei.', text: 'Du får kontrakten på forhånd. Bilen står på parkeringen foran terminalen, og vi betaler parkeringen.' },
        ],
      },
      dropOff: {
        title: 'Levering av bilen',
        text: 'Lever bilen på samme sted. Vi møter deg der og dekker parkeringen. Fyll drivstoff før du kommer: Čelebić Petrol og FAB Petrol ligger begge 2–3 km fra terminalen. Et annet leveringssted er gratis hvis vi avtaler det på forhånd.',
      },
      deposit: {
        title: 'Uten depositum betyr uten depositum',
        text: (excess) => `Vi reserverer ikke penger på kortet ditt. Du betaler leien når du henter bilen, med kort eller kontant. Grunnforsikring er inkludert. Hver bil har en egenandel, som bare gjelder hvis bilen blir skadet. Full dekning reduserer den til ${excess}.`,
      },
      roads: { title: 'Hit går veien herfra', text: 'Podgorica er det beste utgangspunktet for innsjøen, klosteret og fjellene.' },
      carsTitle: 'Biler du kan hente her',
      questionsTitle: 'Spørsmål om Podgorica flyplass',
      questions: ({ hours, borderFee, price }) => [
        {
          q: 'Er det billig å leie bil på Podgorica flyplass?',
          a: `Hos oss starter det på ${price} per dag. Grunnforsikring, fri kjørelengde og levering på flyplassen er inkludert. Du betaler ikke depositum, og henting om natten koster ikke ekstra.`,
        },
        { q: 'Kan jeg hente bilen om natten?', a: 'Ja, uten ekstra kostnad.' },
        { q: 'Trenger jeg kredittkort?', a: 'Nei. Du kan betale med debetkort eller kontant.' },
        { q: 'Hvor tidlig bør jeg bestille?', a: `Minst ${hours} timer i forveien. Trenger du bil før det, skriv til oss på WhatsApp.` },
        { q: 'Kan jeg kjøre til Albania, Bosnia, Kroatia eller Serbia?', a: `Ja. Si fra når du bestiller, så gjør vi papirene klare. Gebyret er ${borderFee} per leieforhold.` },
        { q: 'Har bilene vinterdekk?', a: 'Ja, fra 15. november til 1. april.' },
      ],
    },
    pl: {
      linkText: 'Wynajem auta Podgorica lotnisko',
      metaTitle: 'Wynajem auta Podgorica lotnisko, bez kaucji',
      metaDescription:
        'Wynajem auta na lotnisku w Podgoricy bez kaucji i bez karty kredytowej. Czekamy na Ciebie przy przylotach, także gdy lot się opóźni. Płacisz przy odbiorze.',
      title: 'Wynajem auta na lotnisku w Podgoricy, bez kaucji',
      lede: (price) => `Od ${price} za dzień. Bez kaucji, bez wymaganej karty kredytowej i bez żadnych opłat przed odbiorem samochodu.`,
      picture: { place: 'Kanion Tary', alt: 'Ilustracja: miedziany Volkswagen Touran na drodze przy moście na Tarze' },
      trust: ['Podgorica TGD', 'W dzień i w nocy', 'Bezpłatne odwołanie'],
      pickUp: {
        title: 'Jak wygląda odbiór',
        steps: [
          { title: 'Jesteśmy na miejscu, gdy lądujesz.', text: 'Szukaj tabliczki NORBIL. Ktoś z rodziny spotka się z Tobą osobiście.' },
          { title: 'Lot się opóźnia? Czekamy.', text: 'Podaj numer lotu, a będziemy śledzić Twój przylot. Odbiór w nocy nic nie kosztuje dodatkowo.' },
          { title: 'Kilka minut i ruszasz.', text: 'Umowę wysyłamy wcześniej. Samochód stoi na parkingu przed terminalem, a za parking płacimy my.' },
        ],
      },
      dropOff: {
        title: 'Zwrot samochodu',
        text: 'Oddajesz go w tym samym miejscu. Czekamy tam na Ciebie i płacimy za parking. Zatankuj przed przyjazdem: stacje Čelebić Petrol i FAB Petrol są 2–3 km od terminalu. Zwrot w innym miejscu jest bezpłatny, jeśli ustalimy to wcześniej.',
      },
      deposit: {
        title: 'Bez kaucji znaczy bez kaucji',
        text: (excess) => `Nie blokujemy pieniędzy na karcie. Za wynajem płacisz przy odbiorze, kartą lub gotówką. Podstawowe ubezpieczenie jest w cenie. Każdy samochód ma udział własny, który obowiązuje tylko w razie szkody. Pełne ubezpieczenie obniża go do ${excess}.`,
      },
      roads: { title: 'Dokąd stąd pojechać', text: 'Podgorica to lepszy początek trasy nad jezioro, do klasztoru i w góry.' },
      carsTitle: 'Samochody do odbioru tutaj',
      questionsTitle: 'Pytania o lotnisko w Podgoricy',
      questions: ({ hours, borderFee, price }) => [
        {
          q: 'Czy wynajem auta na lotnisku w Podgoricy jest tani?',
          a: `U nas zaczyna się od ${price} za dzień. W cenie są podstawowe ubezpieczenie, nielimitowany przebieg i dostawa na lotnisko. Nie ma kaucji, a odbiór w nocy nic nie kosztuje dodatkowo.`,
        },
        { q: 'Czy mogę odebrać samochód w nocy?', a: 'Tak, bez dopłaty.' },
        { q: 'Czy potrzebuję karty kredytowej?', a: 'Nie. Możesz zapłacić kartą debetową lub gotówką.' },
        { q: 'Z jakim wyprzedzeniem rezerwować?', a: `Co najmniej ${hours} godziny wcześniej. Jeśli potrzebujesz samochodu szybciej, napisz na WhatsAppie.` },
        { q: 'Czy mogę pojechać do Albanii, Bośni, Chorwacji lub Serbii?', a: `Tak. Powiedz nam przy rezerwacji, żebyśmy przygotowali dokumenty. Opłata wynosi ${borderFee} za cały wynajem.` },
        { q: 'Czy samochody mają opony zimowe?', a: 'Tak, od 15 listopada do 1 kwietnia.' },
      ],
    },
  },
  tivat: {
    en: {
      linkText: 'Car rental Tivat Airport',
      metaTitle: 'Car Rental Tivat Airport, No Deposit',
      metaDescription:
        'Rent a car at Tivat Airport with no deposit and no credit card needed. We meet you with a NORBIL sign, 15 minutes from Kotor. You pay at pick-up.',
      title: 'Car rental at Tivat Airport, no deposit',
      lede: (price) =>
        `From ${price} a day. Land by the bay, meet us at the airport and drive to the old town of Kotor in about 15 minutes.`,
      picture: { place: 'Sveti Stefan', alt: 'Illustration of a blue Škoda Fabia Combi on the coast road above Sveti Stefan' },
      trust: ['Tivat TIV', 'We meet every flight you book with us', 'Free cancellation'],
      pickUp: {
        title: 'From the plane to the coast road',
        steps: [
          { title: 'Look for the NORBIL sign.', text: 'Someone from the family is waiting when you come out.' },
          {
            title: 'Your flight sets the time.',
            text: 'Send us the flight number. If it is late, we wait, at no extra charge.',
          },
          {
            title: 'Keys, and go.',
            text: 'You have read the contract in advance. The car is parked by the terminal, and we pay the parking.',
          },
        ],
      },
      dropOff: {
        title: 'Bringing the car back',
        text: 'Leave extra time in July and August: the road to the airport gets busy. Hifa Oil and INA are both about 2 km away, so you can fill up just before you return the car. We meet you at the airport and cover the parking. Flying home from Podgorica? Returning there is free if we agree it in advance.',
      },
      deposit: {
        title: 'No deposit, no credit card',
        text: (excess) =>
          `We do not block any money. Pay for the rental at pick-up, by debit card, credit card or in cash. Basic cover is included, with an excess that applies only if the car is damaged. Full coverage reduces it to ${excess}.`,
      },
      roads: {
        title: 'The bay is right here',
        text: 'Tivat is the better start for Kotor, the beaches and the mountain road to Lovćen.',
      },
      carsTitle: 'Cars you can pick up here',
      questionsTitle: 'Questions about Tivat Airport',
      questions: ({ hours, borderFee, price }) => [
        {
          q: 'Can I find cheap car hire at Tivat Airport?',
          a: `Our prices start from ${price} a day, with basic cover and unlimited mileage. We meet you at the airport at no extra charge, and there is no deposit to pay.`,
        },
        {
          q: 'How do I get to Herceg Novi?',
          a: 'Take the Kamenari–Lepetane ferry across the bay, or drive around through Kotor and Perast. The ferry takes cars.',
        },
        {
          q: 'Is the road to Lovćen difficult?',
          a: 'It is narrow, with many hairpin bends. Take it slowly and allow at least an hour.',
        },
        {
          q: 'Can I pick up in Tivat and return in Podgorica?',
          a: 'Yes, free of charge if we agree it in advance.',
        },
        {
          q: 'Can I drive to Croatia, Bosnia, Albania or Serbia?',
          a: `Yes. Tell us when you book, so we can prepare the papers. The fee is ${borderFee} per rental.`,
        },
        {
          q: 'How early should I book?',
          a: `At least ${hours} hours ahead. If you need a car sooner, message us on WhatsApp.`,
        },
      ],
    },
    no: {
      linkText: 'Leiebil Tivat flyplass',
      metaTitle: 'Leiebil Tivat flyplass uten depositum',
      metaDescription:
        'Lei bil på Tivat flyplass uten depositum. Du trenger ikke kredittkort. Vi møter deg med NORBIL-skilt, 15 minutter fra Kotor, og du betaler ved henting.',
      title: 'Leiebil på Tivat flyplass, uten depositum',
      lede: (price) =>
        `Fra ${price} per dag. Land ved bukta, møt oss på flyplassen og kjør til gamlebyen i Kotor på rundt 15 minutter.`,
      picture: { place: 'Sveti Stefan', alt: 'Illustrasjon av en blå Škoda Fabia Combi på kystveien over Sveti Stefan' },
      trust: ['Tivat TIV', 'Vi møter alle fly du bestiller bil til', 'Gratis avbestilling'],
      pickUp: {
        title: 'Fra flyet til kystveien',
        steps: [
          { title: 'Se etter NORBIL-skiltet.', text: 'En fra familien venter på deg når du kommer ut.' },
          {
            title: 'Flyet ditt bestemmer tiden.',
            text: 'Send oss flightnummeret. Er flyet forsinket, venter vi uten ekstra kostnad.',
          },
          {
            title: 'Nøkler, og så av gårde.',
            text: 'Du har lest kontrakten på forhånd. Bilen står ved terminalen, og vi betaler parkeringen.',
          },
        ],
      },
      dropOff: {
        title: 'Når du leverer bilen',
        text: 'Beregn ekstra tid i juli og august, for da er det mye trafikk på veien til flyplassen. Hifa Oil og INA ligger begge rundt 2 km unna, så du kan fylle tanken rett før du leverer. Vi møter deg på flyplassen og dekker parkeringen. Flyr du hjem fra Podgorica? Det er gratis å levere bilen der hvis vi avtaler det på forhånd.',
      },
      deposit: {
        title: 'Uten depositum, uten kredittkort',
        text: (excess) =>
          `Vi reserverer ingen penger. Du betaler leien når du henter bilen, med debetkort, kredittkort eller kontant. Grunnforsikring er inkludert, med en egenandel som bare gjelder hvis bilen blir skadet. Full dekning reduserer den til ${excess}.`,
      },
      roads: {
        title: 'Bukta ligger rett utenfor',
        text: 'Tivat er det beste utgangspunktet for Kotor, strendene og fjellveien til Lovćen.',
      },
      carsTitle: 'Biler du kan hente her',
      questionsTitle: 'Spørsmål om Tivat flyplass',
      questions: ({ hours, borderFee, price }) => [
        {
          q: 'Finnes det billig leiebil på Tivat flyplass?',
          a: `Prisene våre starter på ${price} per dag, med grunnforsikring og fri kjørelengde. Vi møter deg på flyplassen uten ekstra kostnad, og du betaler ikke depositum.`,
        },
        {
          q: 'Hvordan kommer jeg til Herceg Novi?',
          a: 'Ta fergen Kamenari–Lepetane over bukta, eller kjør rundt via Kotor og Perast. Fergen tar biler.',
        },
        {
          q: 'Er veien til Lovćen vanskelig?',
          a: 'Den er smal og har mange hårnålssvinger. Kjør rolig og beregn minst en time.',
        },
        {
          q: 'Kan jeg hente i Tivat og levere i Podgorica?',
          a: 'Ja, det er gratis hvis vi avtaler det på forhånd.',
        },
        {
          q: 'Kan jeg kjøre til Kroatia, Bosnia, Albania eller Serbia?',
          a: `Ja. Si fra når du bestiller, så gjør vi papirene klare. Gebyret er ${borderFee} per leieforhold.`,
        },
        {
          q: 'Hvor tidlig bør jeg bestille?',
          a: `Minst ${hours} timer i forveien. Trenger du bil før det, skriv til oss på WhatsApp.`,
        },
      ],
    },
    pl: {
      linkText: 'Wynajem auta Tivat lotnisko',
      metaTitle: 'Wynajem auta Tivat lotnisko, bez kaucji',
      metaDescription:
        'Wynajem auta na lotnisku w Tivacie bez kaucji i bez karty kredytowej. Czekamy z tabliczką NORBIL, 15 minut od Kotoru. Płacisz przy odbiorze.',
      title: 'Wynajem auta na lotnisku w Tivacie, bez kaucji',
      lede: (price) =>
        `Od ${price} za dzień. Lądujesz nad zatoką, spotykasz nas na lotnisku i w około 15 minut dojeżdżasz do starego miasta w Kotorze.`,
      picture: { place: 'Sveti Stefan', alt: 'Ilustracja: niebieska Škoda Fabia Combi na drodze nad Sveti Stefan' },
      trust: ['Tivat TIV', 'Czekamy na każdy lot z rezerwacją u nas', 'Bezpłatne odwołanie'],
      pickUp: {
        title: 'Z samolotu na drogę wzdłuż wybrzeża',
        steps: [
          { title: 'Szukaj tabliczki NORBIL.', text: 'Ktoś z rodziny czeka na Ciebie przy wyjściu.' },
          {
            title: 'Godzinę wyznacza Twój lot.',
            text: 'Wyślij nam numer lotu. Jeśli się opóźni, poczekamy bez dopłaty.',
          },
          {
            title: 'Kluczyki i w drogę.',
            text: 'Umowę znasz już wcześniej. Samochód stoi przy terminalu, a za parking płacimy my.',
          },
        ],
      },
      dropOff: {
        title: 'Oddanie samochodu',
        text: 'W lipcu i sierpniu zaplanuj więcej czasu, bo na drodze do lotniska robi się tłoczno. Stacje Hifa Oil i INA są około 2 km od lotniska, więc możesz zatankować tuż przed zwrotem. Czekamy na lotnisku i płacimy za parking. Wracasz z Podgoricy? Zwrot tam jest bezpłatny, jeśli ustalimy to wcześniej.',
      },
      deposit: {
        title: 'Bez kaucji i bez karty kredytowej',
        text: (excess) =>
          `Nie blokujemy żadnych pieniędzy. Za wynajem płacisz przy odbiorze, kartą debetową, kredytową lub gotówką. Podstawowe ubezpieczenie jest w cenie, z udziałem własnym, który obowiązuje tylko w razie szkody. Pełne ubezpieczenie obniża go do ${excess}.`,
      },
      roads: {
        title: 'Zatoka jest tuż obok',
        text: 'Tivat to lepszy początek trasy do Kotoru, na plaże i górską drogą na Lovćen.',
      },
      carsTitle: 'Samochody do odbioru tutaj',
      questionsTitle: 'Pytania o lotnisko w Tivacie',
      questions: ({ hours, borderFee, price }) => [
        {
          q: 'Czy znajdę tani wynajem auta na lotnisku w Tivacie?',
          a: `Nasze ceny zaczynają się od ${price} za dzień, z podstawowym ubezpieczeniem i nielimitowanym przebiegiem. Czekamy na lotnisku bez dopłaty i nie pobieramy kaucji.`,
        },
        {
          q: 'Jak dojechać do Herceg Novi?',
          a: 'Promem Kamenari–Lepetane przez zatokę albo dookoła, przez Kotor i Perast. Prom zabiera samochody.',
        },
        {
          q: 'Czy droga na Lovćen jest trudna?',
          a: 'Jest wąska i ma wiele ostrych serpentyn. Jedź powoli i zaplanuj co najmniej godzinę.',
        },
        {
          q: 'Czy mogę odebrać samochód w Tivacie i oddać w Podgoricy?',
          a: 'Tak, bezpłatnie, jeśli ustalimy to wcześniej.',
        },
        {
          q: 'Czy mogę pojechać do Chorwacji, Bośni, Albanii lub Serbii?',
          a: `Tak. Powiedz nam przy rezerwacji, żebyśmy przygotowali dokumenty. Opłata wynosi ${borderFee} za cały wynajem.`,
        },
        {
          q: 'Z jakim wyprzedzeniem rezerwować?',
          a: `Co najmniej ${hours} godziny wcześniej. Jeśli potrzebujesz samochodu szybciej, napisz na WhatsAppie.`,
        },
      ],
    },
  },
}
