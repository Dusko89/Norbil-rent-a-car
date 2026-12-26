// The text of the airport pages in each language. It is separate from the dictionaries because
// those are loaded in the browser too, and these pages are rendered on the server.
// Every fact here comes from Dusko (26 December 2026). Amounts come from the data.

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
  readonly pickUp: { readonly title: string; readonly steps: readonly { readonly title: string; readonly text: string }[] }
  readonly dropOff: { readonly title: string; readonly text: string }
  readonly deposit: { readonly title: string; readonly text: (excess: string) => string }
  readonly roads: { readonly title: string; readonly text: string }
  readonly carsTitle: string
  readonly questionsTitle: string
  readonly questions: (facts: { hours: number; borderFee: string }) => readonly { readonly q: string; readonly a: string }[]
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
      questions: ({ hours, borderFee }) => [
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
      questions: ({ hours, borderFee }) => [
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
      questions: ({ hours, borderFee }) => [
        { q: 'Czy mogę odebrać samochód w nocy?', a: 'Tak, bez dopłaty.' },
        { q: 'Czy potrzebuję karty kredytowej?', a: 'Nie. Możesz zapłacić kartą debetową lub gotówką.' },
        { q: 'Z jakim wyprzedzeniem rezerwować?', a: `Co najmniej ${hours} godziny wcześniej. Jeśli potrzebujesz samochodu szybciej, napisz na WhatsAppie.` },
        { q: 'Czy mogę pojechać do Albanii, Bośni, Chorwacji lub Serbii?', a: `Tak. Powiedz nam przy rezerwacji, żebyśmy przygotowali dokumenty. Opłata wynosi ${borderFee} za cały wynajem.` },
        { q: 'Czy samochody mają opony zimowe?', a: 'Tak, od 15 listopada do 1 kwietnia.' },
      ],
    },
  },
}
