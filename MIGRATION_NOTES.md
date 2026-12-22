# Migration notes

Technical inventory of the current React + Vite site, written before the migration to Next.js.
It records what exists today, what must survive the migration and what is known to be broken.

Snapshot: `main` at `dd8a1c7` (21 December 2026), live at https://norbil.me.

---

## 1. Stack

| Part | Today |
|---|---|
| Framework | React 19 SPA, Vite 8, React Router 7 (`BrowserRouter`) |
| Language | JavaScript (JSX), no TypeScript |
| Styling | CSS Modules, design tokens in `src/styles/tokens.css`, globals in `src/styles/global.css` |
| Hosting | Cloudflare Pages, build `npm run build`, output `dist`, production branch `main`, preview deployments off |
| SPA fallback | `public/_redirects`: `/* /index.html 200` |
| Forms | Formspree, called from the browser |
| Tests | none |
| Environment variables | none used |

---

## 2. Routes

| URL | Component | Notes |
|---|---|---|
| `/` | `pages/Home` | Hero, Booking, Fleet, Distances, Electric, Standard, Faq |
| `/vozila/:id` | `pages/CarPage` + `pages/GuestForm` | unknown id renders "Car not found." with status 200 |
| `/privacy` | `pages/Privacy` | |
| `/terms` | `pages/Terms` | |
| anything else | nothing | empty `<main>`, status 200 |

**Query parameters:** `loc`, `from`, `to`. Set by `Booking`, passed on by `CarCard`, read by `CarPage`.
`loc` values: `podgorica`, `tivat`, `kotor`, `budva`, `hercegnovi`. Dates are `YYYY-MM-DD`.

**Anchors:** `#book`, `#fleet`, `#distances`, `#electric`, `#faq`.

**Car ids (public URLs, never rename):** `volkswagen-up`, `renault-clio`, `skoda-fabia`, `skoda-octavia`, `volkswagen-touran`, `mercedes-vito`.

---

## 3. Components

| File | Renders | State | Browser-only APIs |
|---|---|---|---|
| `components/Header` | brand, section links, language buttons, mobile menu, Reserve | `menuOpen` | – |
| `components/Brand` | MNE plate and NORBIL word mark | – | – |
| `components/Hero` | photo (`picture`, WebP + JPG), headline, badges | – | – |
| `components/Booking` | location and date search | location, dates, message | `document.getElementById(...).scrollIntoView`, `useSearchParams` |
| `components/Fleet`, `FleetGrid`, `CarCard` | fleet section and car cards | – | `useSearchParams` (CarCard) |
| `components/Distances` | drive times from Tivat airport | – | – |
| `components/Electric` | 2027 / 2028 / 2030 roadmap | – | – |
| `components/Standard` | four promises | – | – |
| `components/Faq` | six questions | – | – |
| `components/Footer` | pick-up points, links, contact, legal | – | – |
| `components/Contact` | floating call / WhatsApp / email panel | `open` | – |
| `components/ScrollToTop` | scrolls to top on path change | – | `window.scrollTo` |
| `pages/CarPage` | car details, coverage, extras, estimate | location, dates, extras, coverage | `useSearchParams` |
| `pages/GuestForm` | guest details and submission | form, errors, status | `fetch`, uncontrolled honeypot |
| `pages/Privacy`, `pages/Terms` | legal text | – | – |

`today()` in `utils/date.js` uses `new Date().toISOString()`, so it is the UTC date, not the visitor's.

---

## 4. Data

| File | Shape | Used by |
|---|---|---|
| `data/cars.json` | `id, name, year, tag, type, fuel, transmission, seats, bags, ac, note, pricePerDay, deposit, excess, fullCoveragePerDay, fullCoverageExcess, image, heroImage` | FleetGrid, CarPage |
| `data/extras.json` | `id, name, price, perDay` | CarPage |
| `data/distances.json` | `name, note, km, time` | Distances |
| `data/labels.js` | `tagLabels`, `transmissionLabels`, `fuelLabels` | CarCard, CarPage |

Display strings still stored in data and need to move to dictionaries: car `note`, extra `name`, distance `name`, `note` and `time`.
`type` is stored but never shown. Locations are hard-coded in `Booking`, `CarPage`, `Footer` and the JSON-LD; they need one source.

---

## 5. Styling

- Tokens: colours, type scale, spacing, motion in `tokens.css`. `--radius: 0`.
- IBM Plex Sans, Serif and Mono are named in the tokens but **never loaded**. Visitors see the fallback fonts.
- Reduced motion is handled globally in `tokens.css`.
- Rules versus code today: `--gold` is also used for the focus outline, a card hover border and two text accents; `--pine` and `--sage` also style the form success message; the contact button is round.
- Unused files: `src/assets/hero.png`, `src/pages/Home-module.css` (empty), `public/images/jpg/card/*`, `public/images/jpg/hero/*` (about 0.8 MB), `public/images/placeholder.svg`.

---

## 6. Form

`GuestForm` posts JSON to a Formspree endpoint from the browser with the guest fields and the `booking` object from `CarPage`.

- Validation: name, email (contains `@` and `.`), phone, acknowledgement checkbox. Focus moves to the first invalid field, with `aria-invalid` and `aria-describedby`.
- Honeypot `website` is uncontrolled on purpose and read from `form.elements` on submit.
- **Not validated:** location, dates and the price. A request can be sent with no dates and a total of €0, and the total is whatever the browser computed.
- Success message says the reservation is not confirmed.

Other outbound links: `tel:`, `https://wa.me/`, `mailto:booking@norbil.me`.

---

## 7. SEO today

- `index.html` holds one title, description, Open Graph and Twitter tags for every URL, plus two JSON-LD blocks: `AutoRental` and `FAQPage`.
- `CarPage`, `Privacy` and `Terms` render `<title>`, `<meta name="description">` and `<link rel="canonical">` with React 19 metadata. These exist only after JavaScript runs. Car pages end up with **two** description tags, and `og:url` always points to the home page.
- `Home` renders its canonical inside the page body.
- `public/sitemap.xml` is hand-written (9 URLs, `lastmod` 2026-09-10). `public/robots.txt` allows everything.
- Raw HTML of every URL is the same 4.9 KB shell with an empty `<div id="root">`.

---

## 8. Live behaviour (21 December 2026)

| Request | Result |
|---|---|
| `http://norbil.me/` | 301 to `https://norbil.me/` |
| `https://www.norbil.me/vozila/skoda-octavia?loc=tivat` | 301 to `https://norbil.me/vozila/skoda-octavia?loc=tivat` |
| `/`, `/vozila/<id>`, `/privacy`, `/terms` | 200 |
| `/does-not-exist` | **200**, empty page (soft 404) |
| Response headers | `cache-control: public, max-age=0, must-revalidate`, `x-content-type-options: nosniff`, `referrer-policy: strict-origin-when-cross-origin`. No CSP, no HSTS header from the origin |

Both redirects live in Cloudflare, not in this repository, and must keep working after the switch:

- `www` to apex: one Redirect Rule, "Redirect from WWW to non-WWW", 301, matching `https://www.norbil.me/*` and keeping the path and query. It is the only Redirect Rule on the zone (checked 22 December 2026).
- `http` to `https`: not a Redirect Rule, and "Always Use HTTPS" is **off** (checked 22 December 2026). It comes first (`http://www.norbil.me/...` goes to `https://www.norbil.me/...`, then the rule above applies). With both zone options ruled out, Cloudflare Pages most likely does it itself. That is an inference, not confirmed in the docs.

Redirect Rules run at the zone, before the request reaches Pages or a Worker, so the `www` rule survives the switch. The `www` DNS record must stay proxied.

**Launch risk:** if Pages is what sends `http` to `https`, a Worker will not, and `http://` would serve the site unencrypted. Before the switch, turn on "Always Use HTTPS" (SSL/TLS → Edge Certificates) and check `curl -I http://norbil.me/` returns 301 to `https://`. The new app must not add its own `http` redirect, or the two can loop.

### Lab baseline (PageSpeed Insights, Lighthouse 13.9, `https://norbil.me/`, 21 December 2026)

| | Performance | Accessibility | Best Practices | SEO | FCP | LCP | TBT | CLS |
|---|---|---|---|---|---|---|---|---|
| Mobile | 99 | 96 | 100 | 100 | 0.9 s | 2.1 s | 0 ms | 0 |
| Desktop | 100 | 96 | 100 | 100 | 0.3 s | 0.5 s | 0 ms | 0 |

- No field data (Chrome UX Report): too little traffic.
- Accessibility: some text fails the colour contrast check.
- Suggestions: smaller images (about 316 KiB), explicit `width` and `height` on images, about 46 KiB of unused JavaScript.
- `/llms.txt` returns the HTML shell, another effect of the soft 404.

**What this means for the migration:** the current home page already scores near the top in the lab. The new site must not get slower, and the real gains are elsewhere: content in the raw HTML, per-page metadata and real 404s. Next.js ships more JavaScript than this Vite build, so performance is measured again at the end of Phase 1.

---

## 9. Known bugs to fix during the migration

| # | Bug | Where | Phase |
|---|---|---|---|
| 1 | Reversed dates give a negative price (`-5 days`, `€-175`) | `CarPage` | 3 |
| 2 | Request can be sent without location or dates | `GuestForm` | 4 |
| 3 | Minimum rental of 2 days is not enforced | `Booking`, `CarPage` | 3–4 |
| 4 | "Today" is the UTC date | `utils/date.js` | 3 |
| 5 | Header links and Reserve use `#fleet`, so they do nothing outside the home page; footer `/#faq` reloads and stays at the top | `Header`, `Footer` | 3 |
| 6 | ME / EN / NO buttons do nothing | `Header` | 2 |
| 7 | Contact panel does not close on `Esc` or outside click | `Contact` | 3 |
| 8 | `extras.find` has no guard for an unknown id | `CarPage` | 3 |
| 9 | Total is labelled "Total", not an estimate | `CarPage` | 3 |
| 10 | Excess FAQ gives only the full-coverage figure | `Faq` | 3 |
| 11 | Unknown URLs and unknown car ids return 200 | routing | 1, 5 |
| 12 | Car pages have two description tags; `og:url` is always the home page | `index.html`, `CarPage` | 5 |
| 13 | Fonts are never loaded | styles | 1 |
| 14 | Some text fails the colour contrast check | styles | 3 |
| 15 | Images have no explicit `width` and `height` | `CarCard`, `CarPage`, `Hero` | 3 |
| 16 | Copy contradictions: "Operations begin spring 2027" while requests are taken; "Every car electric" next to "Diesel stays" | `Footer`, `Electric` | 3 |

---

## 10. Fixes made on `main` after this branch started

Changes to the live site that must also be carried into the new code by hand.

| Commit | Change | Carried over |
|---|---|---|
| `dd8a1c7` | No deposit in Terms §8 and share descriptions; +382 main line and WhatsApp, +47 Norwegian line | not yet |

---

## 11. Exact current URL list

```
https://norbil.me/
https://norbil.me/vozila/volkswagen-up
https://norbil.me/vozila/renault-clio
https://norbil.me/vozila/skoda-fabia
https://norbil.me/vozila/skoda-octavia
https://norbil.me/vozila/volkswagen-touran
https://norbil.me/vozila/mercedes-vito
https://norbil.me/privacy
https://norbil.me/terms
```

Each `/vozila/<id>` must redirect permanently to `/cars/<id>` with its query string.
