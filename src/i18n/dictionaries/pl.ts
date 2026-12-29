// Polish. Written for the site; a native speaker reviews it. /pl is published in R1.1.
import type { Dictionary } from '../types'

// Polish has three plural forms: 1 miejsce, 2–4 miejsca (also 22–24 …), 5+ miejsc (also 12–14).
function polishPlural(count: number, one: string, few: string, many: string): string {
  if (count === 1) return one
  const lastDigit = count % 10
  const lastTwo = count % 100
  return lastDigit >= 2 && lastDigit <= 4 && (lastTwo < 12 || lastTwo > 14) ? few : many
}

export const pl: Dictionary = {
  meta: {
    homeTitle: 'Wynajem auta Czarnogóra, bez kaucji',
    siteDescription:
      'Wynajem auta w Czarnogórze bez kaucji i bez karty kredytowej. Lokalna rodzina czeka na lotnisku w Podgoricy lub Tivacie. Płacisz przy odbiorze.',
  },
  a11y: {
    skipToContent: 'Przejdź do treści',
    mainNav: 'Menu główne',
    language: 'Język',
    homeLabel: 'Strona główna NORBIL',
  },
  nav: {
    cars: 'Nasze auta',
    concierge: 'Concierge',
    trips: 'Trasy',
    pickUp: 'Miejsca odbioru',
    faq: 'Pytania',
    contact: 'Kontakt',
    whatsapp: 'WhatsApp',
    menu: 'Menu',
  },
  contactPanel: {
    open: 'Kontakt',
    call: 'Zadzwoń',
    callNorwegian: 'Zadzwoń po norwesku',
    email: 'E-mail',
    whatsappMessage: 'Dzień dobry, mam pytanie o samochód.',
    emailSubject: 'Zapytanie o wynajem',
  },
  footer: {
    contact: 'Kontakt',
    phoneNorwegian: 'Po norwesku',
    taxId: 'Numer podatkowy (PIB)',
    registrationNumber: 'Nr rejestrowy',
    country: 'Czarnogóra',
    terms: 'Regulamin',
    privacy: 'Prywatność',
    reviewOnGoogle: 'Oceń nas w Google',
  },
  legal: {
    englishOnlyNote: 'Ten tekst jest na razie dostępny tylko po angielsku.',
  },
  car: {
    orSimilar: 'lub podobny',
    from: 'Od',
    perDay: '/ dzień',
    noDeposit: 'Bez kaucji',
    view: 'Zobacz auto',
    totalForDays: (days) => `za ${days} ${polishPlural(days, 'dzień', 'dni', 'dni')}`,
    fromPerDay: (price) => `Od ${price} za dzień`,
    priceIsEstimate: 'Cena szacunkowa. Pełną cenę wyślemy przed rezerwacją.',
    seats: 'Miejsca',
    bags: 'Bagaże',
    transmission: 'Skrzynia biegów',
    fuel: 'Paliwo',
    seatsCount: (count) => `${count} ${polishPlural(count, 'miejsce', 'miejsca', 'miejsc')}`,
    bagsCount: (count) => `${count} ${polishPlural(count, 'bagaż', 'bagaże', 'bagaży')}`,
  },
  search: {
    title: 'Znajdź samochód',
    location: 'Miejsce odbioru',
    locationPlaceholder: 'Wybierz miejsce odbioru',
    from: 'Data odbioru',
    to: 'Data zwrotu',
    datePlaceholder: 'Wybierz datę',
    submit: 'Znajdź auto',
    errors: {
      location: 'Wybierz, gdzie odbierasz samochód.',
      from: 'Wybierz datę odbioru.',
      to: 'Wybierz datę zwrotu.',
      fromInPast: 'Data odbioru już minęła.',
      returnBeforePickup: 'Data zwrotu musi być późniejsza niż data odbioru.',
      tooShort: (days) => `Najkrótszy wynajem to ${days} ${polishPlural(days, 'dzień', 'dni', 'dni')}.`,
      tooLong: (days) => `W sprawie wynajmu dłuższego niż ${days} dni prosimy o kontakt.`,
    },
    result: (days, place) => `${days} ${polishPlural(days, 'dzień', 'dni', 'dni')}, odbiór: ${place}. Wybierz samochód poniżej.`,
  },
  pricePanel: {
    title: 'Szacunkowa cena',
    cover: 'Wybierz ubezpieczenie',
    options: 'Dodatki',
    chooseDates: 'Wybierz daty, aby zobaczyć szacunkową sumę.',
    rental: (days) => `Wynajem, ${days} ${polishPlural(days, 'dzień', 'dni', 'dni')}`,
    regularPrice: 'Cena regularna',
    total: 'Szacunkowa suma',
    excess: 'Udział własny (tylko w razie szkody)',
    nothingNow: 'Teraz nic nie płacisz.',
  },
  request: {
    title: 'Wyślij zapytanie',
    intro: 'Wypełnij formularz, a potwierdzimy dostępność e-mailem.',
    optional: 'opcjonalnie',
    fromTime: 'Godzina odbioru',
    toTime: 'Godzina zwrotu',
    chooseTime: 'Wybierz',
    earlyMorning: 'Wcześnie rano',
    graceNote: 'Zwrot do 2 godzin później niż godzina odbioru nie dolicza kolejnego dnia.',
    tooSoonHelp: (hours) =>
      `Na przygotowanie samochodu potrzebujemy co najmniej ${hours} godzin. Jeśli potrzebujesz go wcześniej, napisz na WhatsAppie, a powiemy, czy możemy pomóc.`,
    name: 'Imię i nazwisko',
    email: 'E-mail',
    phone: 'Numer telefonu',
    flight: 'Numer lotu',
    message: 'Wiadomość',
    beforeTitle: 'Zanim wyślesz',
    beforeText:
      'Jeśli po potwierdzeniu rezerwacji będziemy musieli zmienić samochód, dostaniesz auto tej samej lub wyższej klasy, z taką samą skrzynią biegów i co najmniej taką samą liczbą miejsc. Pojemność bagażnika zależy od modelu. Daj znać, jeśli zabierasz wózek lub duży bagaż, a sprawdzimy, czy się zmieści.',
    consent: {
      before: 'Znam treść ',
      privacy: 'polityki prywatności',
      between: ' i ',
      terms: 'regulaminu',
      after: ' oraz rozumiem, że wysłanie zapytania nie oznacza potwierdzonej rezerwacji.',
    },
    securityCheck: 'Dokończ tę krótką weryfikację.',
    submit: 'Wyślij zapytanie',
    sending: 'Wysyłanie…',
    note: 'To zapytanie, a nie rezerwacja. Sprawdzimy dostępność i odpowiemy, zwykle w ciągu godziny, podając ostateczną cenę i szczegóły.',
    failed: 'Zapytanie nie zostało wysłane. Spróbuj ponownie, napisz na WhatsAppie lub na booking@norbil.me.',
    sentTitle: 'Zapytanie dotarło',
    sentNotConfirmed: 'Rezerwacja nie jest jeszcze potwierdzona.',
    sentText: 'Dziękujemy. Sprawdzimy dostępność i skontaktujemy się, podając ostateczną cenę i szczegóły.',
    whatsapp: 'Zapytaj na WhatsAppie',
    whatsappMessage: (car, trip) =>
      trip
        ? `Dzień dobry! Czy ten samochód jest dostępny? ${car}, ${trip}.`
        : `Dzień dobry, mam pytanie o ten samochód: ${car}.`,
    errors: {
      name: 'Podaj imię i nazwisko.',
      email: 'Podaj adres e-mail.',
      emailInvalid: 'Podaj prawidłowy adres e-mail.',
      phone: 'Podaj numer telefonu, pod którym możemy się skontaktować.',
      phoneInvalid: 'Podaj prawidłowy numer telefonu z numerem kierunkowym kraju.',
      consent: 'Potwierdź znajomość polityki prywatności i regulaminu.',
      fromTime: 'Wybierz godzinę odbioru.',
      toTime: 'Wybierz godzinę zwrotu.',
      tooSoon: (hours) => `Mniej niż ${hours} godziny od teraz.`,
      tooLong: 'Ten tekst jest za długi.',
      invalid: 'Sprawdź to pole.',
    },
  },
  carPage: {
    metaTitle: (car) => `${car}, wynajem Czarnogóra`,
    metaDescription: (note) =>
      `${note} Bez kaucji i bez karty kredytowej. Odbiór na lotnisku w Podgoricy lub Tivacie.`,
    backToCars: 'Wszystkie samochody',
    includedTitle: 'W cenie',
    included: ['Bez limitu kilometrów', 'Podstawowe ubezpieczenie (CDW)', 'Podstawienie na lotnisko', 'Pomoc telefoniczna 24/7'],
    goodToKnowTitle: 'Dobrze wiedzieć',
    deposit: 'Kaucja',
    depositMeaning: 'Pieniądze blokowane na karcie do czasu zwrotu samochodu. My jej nie pobieramy.',
    excess: 'Udział własny',
    excessMeaning:
      'Część kosztów, którą być może trzeba będzie pokryć samodzielnie, jeśli samochód zostanie uszkodzony. Nie ma szkody, nie ma udziału własnego.',
    fuel: 'Paliwo',
    fuelPolicy: 'Pełny bak przy odbiorze i zwrocie',
    driver: 'Kierowca',
    driverRule: 'Co najmniej 21 lat, prawo jazdy od 2 lat',
    payment: 'Płatność',
    paymentRule: 'Nic teraz; kartą lub gotówką przy odbiorze',
    basicCover: 'Podstawowe ubezpieczenie (CDW)',
    fullCoverage: 'Pełne ubezpieczenie',
    coverageIncludes: 'Pełne ubezpieczenie obejmuje opony, felgi, szyby i podwozie.',
    coverageExcludes: (key) =>
      `Nie obejmuje jazdy pod wpływem alkoholu lub narkotyków, jazdy poza drogami asfaltowymi, zatankowania niewłaściwego paliwa, zgubienia lub uszkodzenia kluczyka (zgubiony kluczyk kosztuje ${key}), szkód, których nam nie zgłoszono, ani szkód bez raportu, o który prosiliśmy.`,
    perDay: (price) => `${price} za dzień`,
    perRental: (price) => `${price} za wynajem`,
  },
  home: {
    hero: {
      eyebrow: 'Rodzinny wynajem aut w Czarnogórze',
      lede: (price) =>
        `Od ${price} za dzień, bez kaucji. Czekamy z kluczykami na lotnisku w Podgoricy lub Tivacie.`,
      trust: {
        noDeposit: 'Bez kaucji',
        freePickUp: 'Bezpłatny odbiór na lotnisku',
        unlimited: 'Bez limitu kilometrów',
        payAtPickUp: 'Płatność przy odbiorze',
      },
      reviews: (count) => `${count} ${polishPlural(count, 'opinia', 'opinie', 'opinii')}`,
      reviewsLabel: (score, count) => `Ocena w Google ${score} na 5, ${count} ${polishPlural(count, 'opinia', 'opinie', 'opinii')}`,
      chooseScene: 'Wybierz krajobraz',
      seeTheDrive: 'Zobacz trasę',
      scenes: {
        coast: {
          label: 'Wybrzeże',
          place: 'Zatoka Kotorska',
          title: { start: 'Wybierz malowniczą', marked: 'trasę' },
          alt: 'Ilustracja: czerwone Renault Clio na nadmorskiej drodze nad Perastem',
        },
        lake: {
          label: 'Jezioro',
          place: 'Jezioro Szkoderskie',
          title: { start: 'Dziś bez', marked: 'pośpiechu' },
          alt: 'Ilustracja: żółty Volkswagen up! nad zakolem rzeki w Pavlova Strana',
        },
        peaks: {
          label: 'Góry',
          place: 'Durmitor',
          title: { start: 'Zostań do pierwszych', marked: 'gwiazd' },
          alt: 'Ilustracja: srebrna Škoda Octavia nad jeziorem w Durmitorze nocą',
        },
      },
    },
    fleet: {
      eyebrow: 'Nasza flota',
      title: 'Wybierz auto.',
      lede: 'Małe, oszczędne i dopasowane do tutejszej jazdy: wąskie uliczki starych miast na wybrzeżu, długie podjazdy w głębi kraju.',
      partnerText:
        'Potrzebujesz czegoś innego albo samochodu w szczycie sierpnia? Załatwimy to przez flotę partnerów w Tivacie i Podgoricy, również bez kaucji. Jeśli samochód przekazuje partner, wiesz o tym wcześniej.',
      filters: {
        gearbox: 'Skrzynia biegów',
        all: 'Wszystkie',
        seats: 'Miejsca',
        anySeats: 'Miejsca',
        seatsFrom: (count) => `${count}+ miejsc`,
        shown: (count) => `Liczba pokazanych samochodów: ${count}`,
        empty: 'Żaden samochód nie pasuje do wybranych filtrów.',
        clear: 'Wyczyść filtry',
      },
      pick: {
        coast: 'Nasz wybór na wybrzeże',
        lake: 'Nasz wybór nad jezioro',
        peaks: 'Nasz wybór w góry',
      },
      askWhatsApp: 'Zapytaj na WhatsAppie',
      whatsappMessage: 'Dzień dobry! Czy macie dostępne inne samochody?',
    },
    pickUp: {
      title: 'Gdzie się spotkamy?',
      lede: 'Przylatujesz samolotem? Podaj nam numer lotu. Jeśli wolisz odebrać auto w mieście, napisz, gdzie się zatrzymujesz, a ustalimy miejsce.',
      button: 'Odbierz tutaj',
      sea: 'Adriatyk',
      lake: 'Jezioro Szkoderskie',
    },
    distances: {
      more: 'Pokaż wszystkie miejsca',
      fewer: 'Pokaż mniej miejsc',
      eyebrow: 'Kraj jest mały',
      title: 'Cały kraj to jednodniowa wycieczka.',
      lede: 'Czarnogóra ma 13 812 km². Z obu lotnisk przed obiadem możesz być nad Adriatykiem, w kanionie albo nad jeziorem polodowcowym. Dlatego warto tu wynająć samochód, zamiast kupować wycieczki.',
      chooseAirport: 'Wybierz lotnisko',
      from: { podgorica: 'Z lotniska w Podgoricy', tivat: 'Z lotniska w Tivacie' },
      distance: 'Odległość',
      drive: 'Czas jazdy',
      season: 'Latem trzeba liczyć się z korkami i opóźnieniami, zwłaszcza na wybrzeżu. Zaplanuj więcej czasu.',
      footnote:
        'Czasy są orientacyjne, bez dużego ruchu. Prom Kamenari–Lepetane oszczędza około pół godziny w kierunku Herceg Novi.',
    },
    standard: {
      eyebrow: 'Nordyckie standardy',
      title: 'Bez niespodzianek przy ladzie.',
      lede: 'Znasz cenę, udział własny i zasady tankowania, zanim cokolwiek zapłacisz. Tak rozumiemy nordyckie standardy.',
      items: [
        {
          title: 'Pełna cena na piśmie',
          text: 'Strona pokazuje cenę szacunkową. Zanim cokolwiek zapłacisz, wyślemy Ci na piśmie pełną cenę z podatkami, udział własny i zasady tankowania.',
        },
        {
          title: 'Bez kaucji',
          text: 'Przy żadnym samochodzie. Nie blokujemy też środków na karcie.',
        },
        {
          title: 'Serwis zgodnie z planem',
          text: 'Przeglądy według zaleceń producenta i historia serwisowa każdego samochodu.',
        },
        {
          title: 'Odpowiedzi w Twoim języku',
          text: 'Po czarnogórsku, angielsku i norwesku, od rodziny, która prowadzi wypożyczalnię.',
        },
      ],
    },
    reviews: {
      title: 'Kilka słów od naszych gości.',
      all: (count) => `Wszystkie opinie w Google (${count})`,
      stars: '5 na 5 gwiazdek',
      note: 'Przetłumaczone fragmenty · Mapy Google',
      previous: 'Poprzednia opinia',
      next: 'Następna opinia',
    },
    concierge: {
      eyebrow: 'NORBIL Concierge · W cenie wynajmu',
      title: 'Zapytaj, dokąd my byśmy pojechali.',
      pictureAlt: 'Stolik dla dwojga nad wodą w Peraście',
      chooseTopic: 'W czym możemy pomóc?',
      topics: [
        {
          label: 'Kolacja',
          note: 'Stolik nad wodą czy spokojna konoba na wzgórzach? Napisz, gdzie się zatrzymujesz i co lubisz jeść. Zaproponujemy miejsce i możemy zarezerwować stolik.',
          whatsappMessage: 'Dzień dobry! Czy pomogą nam Państwo znaleźć miejsce na kolację? Zatrzymujemy się w: ',
        },
        {
          label: 'Rejs łodzią',
          note: 'Spokojny poranek na jeziorze czy kąpiel w zatoce? Napisz, kiedy i w ile osób chcecie popłynąć. Skontaktujemy Was z lokalnym skiperem albo sprawdzimy godziny rejsów.',
          whatsappMessage: 'Dzień dobry! Czy pomogą nam Państwo zaplanować rejs łodzią? Termin i liczba osób: ',
        },
        {
          label: 'Z dziećmi',
          note: 'Szukasz plaży z cieniem i miejsca na obiad w pobliżu? Napisz, w jakim wieku są dzieci i jak daleko chcecie jechać. Zaproponujemy kilka wygodnych przystanków.',
          whatsappMessage: 'Dzień dobry! Co polecają Państwo na dzień z dziećmi? Wiek dzieci: ',
        },
      ],
      button: 'Zapytaj na WhatsAppie',
      terms: 'Nasza pomoc jest w cenie każdego wynajmu. Restauracji, skiperowi lub biuru płacisz bezpośrednio.',
      contactNote: 'Pisz do nas o każdej porze po lokalne wskazówki. W pilnej sprawie dotyczącej wynajmu dzwoń do nas 24/7.',
      signature: 'Rodzina Drakić',
    },
    postcards: {
      eyebrow: 'Nasze ulubione trasy',
      title: 'Pocztówki z domu.',
      country: 'Czarnogóra',
      drives: {
        coast: {
          title: 'Poranek w Peraście',
          text: 'Wyjedź z Tivatu wcześnie rano. W Kotorze kup ciepły burek, a potem jedź wzdłuż wody do Perastu. Zaparkuj na skraju miasteczka i ostatni odcinek przejdź pieszo. Zamów kawę przy stoliku nad wodą i popatrz na łodzie płynące na wyspy.',
          carReason: 'Łatwo nim zaparkować, gdy nad zatoką trafi się mała luka.',
        },
        lake: {
          title: 'Zakole rzeki',
          text: 'Z Podgoricy jedź do Pavlovej Strany. To właśnie zakole rzeki widać na obrazku. Potem jedź dalej do Rijeki Crnojevicia na obiad przy starym kamiennym moście i zamień auto na drewnianą łódź.',
          carReason: 'Mały i zwinny na wąskich zakrętach w drodze nad rzekę.',
        },
        peaks: {
          title: 'Zmierzch w Durmitorze',
          text: 'Na drogę z Nikšicia do Žabljaka przeznacz cały dzień. Zostaw auto na parkingu przy Czarnym Jeziorze i przejdź się przez sosnowy las, póki jest jasno. Po powrocie do domku włóż sweter i wyjdź z herbatą na zewnątrz. Spójrz w górę.',
          carReason: 'Zmieszczą się górskie buty, ciepłe ubrania i wszystkie bagaże.',
        },
      },
      openMap: 'Otwórz trasę w Google Maps',
      write: 'Napisz pocztówkę',
      message: 'Twoja wiadomość',
      greeting: 'Szkoda, że Cię tu nie ma!',
      save: 'Zapisz pocztówkę',
      close: 'Zamknij',
      failed: 'Obrazek się nie wczytał. Zamknij pocztówkę i otwórz ją ponownie.',
    },
    hosts: {
      eyebrow: 'Słowo od nas',
      title: 'Poznaj swoich gospodarzy.',
      pictureAlt: 'Zakole rzeki w Pavlova Strana',
      paragraphs: [
        'Jesteśmy rodziną Drakić. Żyjemy między Norwegią a Czarnogórą i razem prowadzimy NORBIL. Możesz się z nami skontaktować przez cały okres wynajmu, w dzień i w nocy.',
        'Lądujesz w porze obiadu? Zapytaj, gdzie sami zatrzymalibyśmy się w drodze z lotniska. Mamy kilka ulubionych miejsc.',
      ],
      button: 'Zapytaj nas na WhatsAppie',
      whatsappMessage: 'Dzień dobry! Czy możecie polecić miejsce na postój po drodze?',
    },
    faq: {
      more: 'Więcej pytań',
      fewer: 'Mniej pytań',
      eyebrow: 'Zanim ruszysz',
      title: 'Dobrze wiedzieć.',
      border: {
        q: 'Czy mogę pojechać do Albanii, Bośni, Chorwacji albo Serbii?',
        a: (fee) =>
          `Tak. Powiedz nam przy rezerwacji: do przekroczenia granicy potrzebna jest podpisana papierowa umowa z naszą pieczątką i zielona karta, które przygotujemy przed przekazaniem samochodu. Opłata za przekroczenie granicy: ${fee}, jednorazowo za cały wynajem.`,
      },
      deposit: {
        q: 'Czy potrzebna jest kaucja lub karta kredytowa?',
        a: 'Nie. Żaden samochód nie wymaga kaucji i nie blokujemy pieniędzy na karcie. Możesz zapłacić kartą debetową lub gotówką.',
      },
      excess: {
        q: 'A udział własny?',
        a: (min, max) =>
          `Każdy samochód ma podstawowe ubezpieczenie z udziałem własnym od ${min} do ${max}, zależnie od samochodu; strona każdego auta podaje kwotę. Pełne ubezpieczenie obniża go do 0 € w przypadku szkód, które obejmuje.`,
      },
      licence: {
        q: 'Jakiego prawa jazdy potrzebuję?',
        a: 'Prawo jazdy musi mieć co najmniej dwa lata, a kierowca co najmniej 21 lat. Prawo jazdy spoza UE: zabierz międzynarodowe prawo jazdy razem ze swoim.',
      },
      payment: {
        q: 'Jak i kiedy płacę?',
        a: 'Nic przy rezerwacji. Kartą lub gotówką przy odbiorze, na podstawie umowy, którą już przeczytałeś.',
      },
      cancel: {
        q: 'Czy mogę zrezygnować?',
        a: 'Tak, bez opłat. Nic nie płacisz z góry, więc nie ma czego zwracać. Daj nam znać jak najszybciej.',
      },
      damage: {
        q: 'Co zrobić, jeśli samochód zostanie uszkodzony?',
        a: (phone, maxFee) =>
          `Zatrzymaj się w bezpiecznym miejscu. Jeśli ktoś jest ranny, najpierw zadzwoń pod 112. Potem zadzwoń do nas pod ${phone}, o każdej porze, zanim przestawisz samochód, chyba że pozostawienie go tam jest niebezpieczne. Zrób zdjęcia samochodu, uszkodzeń i miejsca. Powiemy Ci, czy potrzebny jest raport policyjny, czy wspólne oświadczenie o zdarzeniu drogowym. Zadzwoń też w sprawie małej rysy. Pełne ubezpieczenie obowiązuje tylko wtedy, gdy do nas zadzwonisz i uzyskasz raport, o który poprosimy. Jeśli powiemy, że nie jest potrzebny, ubezpieczenie nadal obowiązuje. Jeśli policja pobierze opłatę za raport, pokrywasz ją, maksymalnie ${maxFee}.`,
      },
      night: {
        q: 'Czy mogę odebrać samochód w nocy?',
        a: 'Tak, bez dodatkowej opłaty. Podaj numer lotu, a poczekamy, jeśli samolot się spóźni.',
      },
      returnElsewhere: {
        q: 'Czy mogę zwrócić samochód w innym miejscu?',
        a: 'Samochód zwracasz w miejscu odbioru. Inne miejsce zwrotu jest bezpłatne, jeśli uzgodnimy je wcześniej.',
      },
      minimum: {
        q: 'Jaki jest najkrótszy okres wynajmu?',
        a: (days) => `${days} dni.`,
      },
      fuel: {
        q: 'A paliwo?',
        a: 'Pełny bak przy odbiorze i przy zwrocie. Zatankuj w pobliżu miejsca zwrotu i nie ma już nic do rozliczenia.',
      },
      route: {
        q: 'Czy pomożecie mi zaplanować trasę?',
        a: 'Oczywiście. Napisz, gdzie się zatrzymujesz i ile masz czasu. Zaproponujemy trasę i miejsca, w których warto się zatrzymać.',
      },
    },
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
