# Norbil

Website of NORBIL DOO, a small car rental company in Montenegro. Live at https://norbil.me. It takes real rental requests and is also the owner's developer portfolio.

This repository is public. Never put business notes, customer data or secrets in tracked files.

## Start here

1. Read `handover.local/HANDOVER.md` and `handover.local/PLAN.md` if they exist (git-ignored). The handover holds the history and business context; the plan holds the current phases, decisions and open questions. Where they disagree, the plan is newer.
2. Check `git status` and the current branch before changing anything.
3. If the code and the handover disagree, trust the code and tell Dusko.

## Status

- `main` is the live React 19 + Vite SPA. Every push to `main` deploys to production. Urgent fixes to the live site still go to `main`.
- The migration happens on the branch `nextjs-migration`. Each phase gets a short branch (for example `phase-1-skeleton`) and a pull request into `nextjs-migration`. The final pull request into `main` is merged only at launch, after automatic Cloudflare Pages builds are turned off.
- Cloudflare Pages preview deployments are disabled, so pushing other branches deploys nothing.
- Framework: **Next.js** (App Router, TypeScript), confirmed by Dusko on 2026-12-21. Astro was considered and rejected: it ships less JavaScript, but Next.js reuses the existing React components and fits the portfolio and the planned internal system.
- Phase 0 (preparation) comes first. Do not scaffold before it is done.
- Languages: English at `/`, Norwegian at `/no`, Polish at `/pl`. Montenegrin and Russian come later.
- Admin: part of the same Next.js app, served at `admin.norbil.me` behind Cloudflare Access, `noindex`, and checked on the server. It comes after the public launch.

## Commands (current Vite app)

- `npm run dev`
- `npm run build`
- `npm run lint`

## Working with Dusko

- Talk to him in Montenegrin. Code, comments and commit messages are in English.
- Be direct. Challenge weak decisions, and mark anything unverified as unverified.
- He is learning and must be able to explain this code in interviews. After each step, briefly explain what changed and why.
- Work in small steps, one commit each.
- Claude may commit, push and open pull requests, but asks Dusko first every time. One approval covers one action.
- Do not deploy, install packages, merge pull requests or touch `main` without his approval.
- Commit format: short imperative title, then lines starting with `- `.

## Rules that must hold

**Content**
- A request is not a booking. The site never says a reservation is confirmed, and prices are estimates.
- No deposit on any car. Excess is per car; paid full coverage reduces it to €0.
- There are no electric cars yet. Never imply otherwise.
- No invented reviews, numbers or claims. Tone: honest, practical, local, not premium.
- Claude writes the Norwegian and Polish copy. It may go live before a native speaker reviews it, and is corrected after the review.
- Terms and Privacy stay in English on every language version until a native speaker has reviewed the translation.
- The minimum rental is 2 days. Prices can vary by season and by promotion; a promotion shows only a real earlier price.

**Design**
- `src/styles/tokens.css` is the source of truth. CSS Modules, no Tailwind.
- `--gold` only for booking actions. `--pine` and `--sage` only in the electrification section. `--plate` only on the brand mark.
- Typeface: IBM Plex Sans, Serif and Mono. Square corners are intentional.

**Data**
- Cars, extras and distances live in data files. Store keys, not display strings, so translations stay separate.
- Car ids are public URLs. Do not rename them.

**Security and privacy**
- Never read, print or commit `.env*` files. Secrets live only in the local env file and Cloudflare secrets.
- Validate every request on the server and recalculate the price there.
- No personal data in URLs or logs.
- Do not change MX records. Cloudflare Email Routing depends on them.

**SEO**
- The main content of each page must be in the raw HTML. Check with `curl`, not only in the browser.
- Every old `/vozila/<id>` URL redirects permanently to `/cars/<id>`, keeping query parameters.
- Each page has its own title, description, canonical and hreflang. Unknown URLs return a real 404.
- Preview deployments are `noindex`; production is not.

**Accessibility**
- Keep labels, `aria-invalid`, `aria-describedby`, focus on the first invalid field, visible focus and reduced motion.

## Done means

Build and lint pass, tests for the changed logic pass, the page was checked at mobile and desktop width, and anything not verified is stated.
