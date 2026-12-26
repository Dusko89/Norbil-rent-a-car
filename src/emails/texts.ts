// The text of the guest's email in each language. It is separate from the dictionaries because
// those are loaded in the browser too, and the browser never needs this. Names that the site
// already uses (cars, places, extras, price lines) still come from the dictionaries.

import type { Locale } from '@/i18n/locales'

export type GuestEmailTexts = {
  readonly subject: (car: string, dates: string) => string
  // name is undefined when it does not look like a name (see greetingName).
  readonly greeting: (name: string | undefined) => string
  readonly received: string
  readonly notConfirmed: string
  readonly summary: string
  readonly car: string
  readonly pickUp: string
  readonly dropOff: string
  // Longer than on the site: in an email, a bare "Excess: €600" was read as a deposit.
  readonly excess: string
  readonly estimate: string
  readonly questions: (whatsapp: string) => string
  readonly notYou: string
}

export const guestEmailTexts: Record<Locale, GuestEmailTexts> = {
  en: {
    subject: (car, dates) => `We received your request: ${car}, ${dates}`,
    greeting: (name) => (name ? `Hi ${name},` : 'Hi,'),
    received:
      'Thank you for your request. We are checking availability and will reply, usually within the hour, with the final price and booking details.',
    notConfirmed: 'Your reservation is not confirmed yet.',
    summary: 'Your request',
    car: 'Car',
    pickUp: 'Pick-up',
    dropOff: 'Return',
    excess: 'Excess (only if the car is damaged)',
    estimate: 'The total is an estimate. Nothing is charged now.',
    questions: (whatsapp) =>
      `Would you like to change something? Reply to this email or message us on WhatsApp: ${whatsapp}.`,
    notYou: 'If you did not send this request, you can ignore this email.',
  },
  no: {
    subject: (car, dates) => `Vi har mottatt forespørselen din: ${car}, ${dates}`,
    greeting: (name) => (name ? `Hei ${name}!` : 'Hei!'),
    received:
      'Takk for forespørselen. Vi sjekker om bilen er ledig og svarer, som regel innen en time, med endelig pris og detaljer.',
    notConfirmed: 'Reservasjonen er ikke bekreftet ennå.',
    summary: 'Din forespørsel',
    car: 'Bil',
    pickUp: 'Henting',
    dropOff: 'Levering',
    excess: 'Egenandel (kun ved skade)',
    estimate: 'Totalprisen er et anslag. Ingenting belastes nå.',
    questions: (whatsapp) =>
      `Vil du endre noe? Svar på denne e-posten eller skriv til oss på WhatsApp: ${whatsapp}.`,
    notYou: 'Hvis du ikke har sendt denne forespørselen, kan du se bort fra e-posten.',
  },
  pl: {
    subject: (car, dates) => `Otrzymaliśmy Twoje zapytanie: ${car}, ${dates}`,
    // No name: Polish would need its vocative form, which code cannot build.
    greeting: () => 'Dzień dobry,',
    received:
      'dziękujemy za zapytanie. Sprawdzamy dostępność i odpowiemy, zwykle w ciągu godziny, podając ostateczną cenę i szczegóły.',
    notConfirmed: 'Rezerwacja nie jest jeszcze potwierdzona.',
    summary: 'Twoje zapytanie',
    car: 'Samochód',
    pickUp: 'Odbiór',
    dropOff: 'Zwrot',
    excess: 'Udział własny (tylko w razie szkody)',
    estimate: 'Podana suma jest szacunkowa. Teraz nic nie płacisz.',
    questions: (whatsapp) =>
      `Chcesz coś zmienić? Odpowiedz na tego e-maila lub napisz do nas na WhatsAppie: ${whatsapp}.`,
    notYou: 'Jeśli to zapytanie nie pochodzi od Ciebie, zignoruj tę wiadomość.',
  },
}
