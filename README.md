# Norbil — car rental website

Live at **[norbil.me](https://norbil.me)**

The website of NORBIL DOO, a small family car rental company in Montenegro. Guests see the cars,
get an estimated price for their dates and send a rental request, in English, Norwegian or Polish.

This is a real project for a real company, and it is also my first one. The first version was a
React single-page app built with Vite. This is the second version, moved to Next.js.

---

## Stack

- **Next.js** (App Router), **React** and **TypeScript** in strict mode
- **CSS Modules** with design tokens in CSS custom properties, no UI library
- **zod** to check requests on the server
- **Resend** for email, **Cloudflare Turnstile** against bots
- **Cloudflare Workers** for hosting, through the OpenNext adapter
- **Vitest** for unit tests

---

## Running it

```bash
npm install
npm run dev
```

The pages work without any keys. Sending a request needs the two in `.dev.vars.example`.

| Command | What it does |
|---|---|
| `npm run build` | Production build |
| `npm run lint` | ESLint |
| `npm run typecheck` | TypeScript, without output files |
| `npm test` | Unit tests |
| `npm run cf:preview` | Builds for Cloudflare Workers and runs it locally |

---

## Structure

```
src/
  app/          routes: (en), (no) and (pl), plus the request API
  components/   one component, one .module.css
  data/         cars, prices, extras, pick-up points, reviews
  emails/       the emails to the guest and to us
  i18n/         texts, formats and addresses for each language
  lib/          dates, prices, validation, SEO: plain functions with tests
  styles/       tokens.css, global.css, fonts
workers/
  booking-mail/ a separate Worker for an automatic reply to incoming email
```

---

## Why I moved from Vite to Next.js

The first version sent every page as an almost empty HTML file that JavaScript filled in. A
shared link to any car showed the title and preview of the home page, because Facebook and WhatsApp
do not run JavaScript. An unknown address answered with 200 instead of 404.

Now every page is built in advance as complete HTML, with its own title, description and language
links. A server also made three other things possible: secret keys that never reach the browser,
validation that a visitor cannot skip, and real 404 pages.

---

## Decisions

**A request is not a booking.** The price on the page is an estimate, and the site, the email and
the Terms all say so. We confirm the reservation, not the form.

**The server does not trust the browser.** The same functions check the dates and calculate the
price in both places. The browser uses them to show the result at once. The server runs them again
and ignores any price it was sent.

**Client components only where the visitor does something.** The search, the request form, the
distance table and the scene switcher are client components. The rest of a page needs no JavaScript
of its own in the browser.

**Three root layouts.** Each language has its own, so `<html lang>` is right in the HTML itself.
The addresses are translated too: `/cars/renault-clio`, `/no/leiebil/renault-clio`,
`/pl/samochody/renault-clio`.

**Keys, not display strings.** The data says `estate`, the dictionary says "Estate",
"Stasjonsvogn" or its Polish name. TypeScript reports a missing translation before the build does.

**URL as state.** Dates and pick-up point live in the address, so a link can be shared and a
refresh loses nothing. Personal details never go there.

**Old links still work.** The first version used `/vozila/<id>`. Those addresses redirect
permanently to `/cars/<id>` and keep the dates.

**Our email first, the guest's second.** If the email to us fails, the guest is told that the
request was not sent. If only their confirmation fails, the request still counts. Sending the same
request twice does not send the emails twice.

**Nothing personal in the logs.** A log line holds a status and an error name, never a name, an
address or a message.

**CSS in layers.** `tokens.css` holds the variables, `global.css` what repeats everywhere, and each
component has its own module. The design system stays visible in one place.

**Accessible errors.** `aria-invalid` and `aria-describedby` connect each field to its message, and
the first wrong field gets the focus. Animations stop when the visitor asks for reduced motion.

---

## What I found hard

Connecting the dots.

Writing a component on its own is one thing. Writing it so that it still works
for whatever is next on the list is different. Choosing keys instead of display
strings because translations are coming. Putting dates in the URL because the
booking form and the car page both need them. Deciding where state should live
before I knew what would need it.

That was the first time I was dealing with how a real project actually works —
making a decision now while keeping in mind what comes after it.

---

## Known limitations

I know about these. They are not oversights.

**Requests are not stored.** They arrive by email. A database comes with the admin.

**Prices live in the code.** Changing one means a new deploy, until the admin exists.

**Unit tests only.** The logic and the request API are tested. The pages are checked by hand, on
phone and desktop widths.

**Translations need a second pair of eyes.** Native speakers have not reviewed the Norwegian and
Polish texts yet. Terms and Privacy stay in English until then.

---

## Next

- An admin for prices, seasons and requests
- Montenegrin and Russian
- Real photos of every car

---

## Credit

The photograph of the river is mine, taken at Rijeka Crnojevića and edited afterwards.

The map of the pick-up points uses data from © OpenStreetMap contributors via
geoBoundaries (ODbL) and Natural Earth.

The typefaces are Manrope, DM Sans and Caveat. Their licences are in
[src/styles/fonts/LICENSES.md](src/styles/fonts/LICENSES.md).
