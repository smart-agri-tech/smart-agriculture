# Smart Agriculture / SA.TECH — how to run and ship it

State on 20 December 2026. Live site: https://www.smart-agriculture.tech.
The new home page (the SATECH company presentation) is on the branch `claude/satech-landing`. It is **not merged into `main` yet** and there is no pull request. What the live site serves right now could not be checked from here.

Vue 3 + Vite single-page app, styled with Tailwind CSS v4, using Supabase for auth and data.

## 1. Getting started

```bash
bun install
bun run dev        # http://localhost:3000
```

Create `.env.local` in the project root (it is not committed):

```
VITE_SUPABASE_URL=https://<project>.supabase.co
VITE_SUPABASE_ANON_KEY=sb_publishable_...
# Turns /check on in production builds (it is always on in dev).
VITE_COMPLIANCE_CHECK_ENABLED=false
# Field Log console: where "Log in" and "Join the pilot" on the home page lead.
VITE_FIELD_LOG_APP_URL=https://app.smart-agriculture.tech
```

Get the keys in Supabase → Project Settings → API (Project URL and Publishable key). Never put the secret key `sb_secret_…` here: everything prefixed `VITE_` is compiled into the browser bundle.

`VITE_FIELD_LOG_BOT_URL` is read only by the old `FieldLogPage.vue`, which is no longer routed. You do not need to set it.

## 2. Scripts

| Command | What it does |
|---|---|
| `bun run dev` | Dev server on port 3000 |
| `bun run test` | All tests under `src/`: `/check` rules, counters, `.ics`, legal details and the home page texts (23 tests) |
| `bun run build` | Type-check (`vue-tsc`) and build to `dist/` |
| `bun run lint` | ESLint |
| `bun run preview` | Serve the production build locally |

`bun run test` used to run only `src/lib` (19 tests). It now runs all of `src`, including `src/i18n/landing.test.ts`: the same keys in EN · CA · ES, no empty strings, no "Work'n'Roll", and the deck figures (28 h, 750, 120, 150) in every language.

Type-checking needs Node.js on the `PATH`: `vue-tsc` does not run under Bun alone. Without Node you can build with `bunx vite build` (no type check). Vercel has Node.

## 3. Deploy

Vercel is not connected to GitHub, so a push does not deploy anything. Deploy from a machine that has the `.vercel/` link (not committed):

```bash
bunx vercel login                 # once, account wonderfeelwheel-4974
bunx vercel deploy                # preview (behind Vercel protection)
bunx vercel deploy --prod         # live site
```

Vercel project: `katyaakhs-projects/smart-agriculture`, domain `smart-agriculture.tech`. To get automatic deploys, connect the repository in Vercel → Project Settings → Git.

**Not confirmed:** which repository Vercel treats as the source (the dashboard showed `katyaakh/smart-agriculture`, while the code now lives in `smart-agri-tech/smart-agriculture`), and who may push. Earlier, pushes to this repository went out as `katyaakh` because `wonderfeel-design` had no rights. Check both before the first deploy.

Order for shipping the SATECH home page:
1. Deploy the branch `claude/satech-landing` as a preview. Check `/` in EN · CA · ES, on a phone, and the "Check my farm" button.
2. Open a pull request into `main` and merge it.
3. Run `bunx vercel deploy --prod`.

The contact form posts to Formspree (`https://formspree.io/f/mgaolqwq`).

## 4. Vercel variables (Production)

| Variable | Value |
|---|---|
| `VITE_SUPABASE_URL` | the Supabase project (`pfiszihv…`) |
| `VITE_SUPABASE_ANON_KEY` | its publishable key |
| `VITE_COMPLIANCE_CHECK_ENABLED` | `true`. Without it `/check` shows the 404 page and the "Check my farm" buttons on the home page lead nowhere (**the live value has not been checked**) |
| `VITE_FIELD_LOG_APP_URL` | optional; defaults to `https://app.smart-agriculture.tech` |
| `RESEND_API_KEY` | unused, can be deleted |

Values are read at build time, so a change needs a new deploy.

## 5. Connected services

- **Supabase**: sign-in, registration, the `onboarding` table with RLS ("everyone sees only their own row"). Authentication → URL Configuration: Site URL `https://www.smart-agriculture.tech`, Redirect URL `https://www.smart-agriculture.tech/reset-password`. Users of the old project (`bsttce…`) were not migrated.
- **Formspree**: the home page contact form (`src/components/ContactForm.vue`). The email subject stays in English.
- **Vercel**: hosting. `vercel.json` sets Vite and a rewrite to `index.html` so deep links like `/check` work.
- **Field Log**: separate repositories in the `smart-agri-tech` organisation, see section 10.

## 6. Layout

| Path | What it is |
|---|---|
| `src/router.ts` | All routes, page titles, the `/check` flag. `/field-log` now redirects to `/` |
| `src/pages/LandingPage.vue` | Home page, the SATECH presentation: header, problem, how it works, impact, regulation, "Does your farm comply?" block, pilot and pricing, team, contact |
| `src/i18n/landing.ts` | All home page texts: `en`, `ca`, `es` objects of one `LandingTexts` type |
| `src/i18n/landing.test.ts` | Test of those texts (see section 2) |
| `src/pages/` | The other pages: `/login`, `/register`, `/reset-password`, `/onboarding`, `/dashboard/*`, `/check`, `/privacy` |
| `src/components/` | Shared pieces (`check/` for the compliance check, `dashboard/` for the dashboard and charts) |
| `src/lib/compliance/` | Farm Compliance Check logic: rules, deadlines, counters, `.ics`. Pure functions with tests |
| `src/lib/compliance/locales/{en,ca,es}.ts` | All `/check` texts in three languages |
| `src/lib/compliance/deadlines.ts` | Deadline dates and links to official sources |
| `src/lib/compliance/keyDates.ts` | The "Key dates" block and counters; the home page takes the 1 January 2027 countdown from here |
| `src/lib/legal.ts` | Data controller details, policy version |
| `src/i18n/privacy/{en,ca,es}.ts` | Privacy policy, consent checkbox and cookie notice texts |
| `src/components/ConsentCheckbox.vue`, `CookieNotice.vue` | Required consent checkbox and the cookie notice |
| `src/components/LangSwitch.vue`, `src/composables/useLang.ts` | EN · CA · ES switch (browser language, remembered in `localStorage`, key `satech-lang`) |
| `src/data/farm.ts` | Demo data shown on the dashboard |
| `src/pages/FieldLogPage.vue`, `src/i18n/fieldLog.ts` | Old product page: not routed, can be deleted |
| `public/` | Favicons, `site.webmanifest`, logo |

## 7. Common edits

- **Home page text:** edit the string in `src/i18n/landing.ts` in all three languages, then `bun run test` and deploy.
- **Pilot prices on the home page** (€750 pilot, €120 per farm per year, €150 individual): the `pilot` keys in `landing.ts`. The test checks the figures are present in every language, so change them everywhere at once and update the test.
- **Team:** `team` in `landing.ts`. Currently Katerina A, Maria Y, Peter V, Tur C (names as you typed them; "Tur C" is assumed to be short for Chimi Tur). There are no photos, so initials are shown.
- **`/check` text:** `src/lib/compliance/locales/<language>.ts`, then deploy.
- **A deadline date:** `deadlines.ts` (result table and `.ics`) and the caption in `locales/*` → `deadlines`; for the "Key dates" block, `keyDates.ts` and `locales/*` → `keyDates`. Then `bun run test`.
- **Hide `/check`:** set `VITE_COMPLIANCE_CHECK_ENABLED=false` in Vercel and deploy.
- **Privacy policy:** edit `src/i18n/privacy/*`, then raise `POLICY_VERSION` in `src/lib/legal.ts`. "Last updated" changes and the cookie notice shows again for everyone.
- **Favicons:** files in `public/`, links in `index.html` with `?v=2`; raise to `?v=3` when you replace them, or browsers keep the old ones.

## 8. Known problems

- **iCloud.** If the project sits in `~/Documents`, iCloud has restored deleted Next.js files (`src/app/`, `postcss.config.mjs`, `next.config.ts`) and renamed `favicon.ico`. Symptom: the build fails with an error about `@tailwindcss/postcss`. Fix: delete the restored files (`git status` lists them as untracked). A lasting fix is to move the project outside iCloud, for example `~/dev/smart-agriculture`.
- The dev server dies when you switch branches (Vite restarts because `vite.config.ts` or `tsconfig.json` changed). Run `bun run dev` again.
- `bunx vercel deploy --prod` sometimes hangs when chained with other commands. Run it on its own.
- The home page header is tight on a narrow phone: in CA and ES the check button is shortened ("Comprova" / "Comprueba"), otherwise the language switch is pushed off screen.

## 9. Open questions

- The privacy policy is a draft and needs a lawyer: retention periods (12 months, 30 days), the wording on transfers to the US.
- The CA/ES texts on the home page, in `/check` and in the policy were written without a native speaker and need a review, especially terms like "dejeccions ramaderes", "Preparació normativa", "Conreus extensius".
- The funding line on the home page (Departament d'Empresa, Programa Primer, FSE+) is in Catalan in every language. Its wording, and whether the pilot prices may be public, are not confirmed.
- Dates: the DUN window closes on 30 April (accepted by default); CUE is 1 January 2028.
- Analytics: if you add Google Analytics or a pixel, the current cookie notice is not enough; you need a consent banner.
- Still missing for the home page: team photos, a video or GIF and prototype screenshots.

## 10. Field Log: three repositories and Render

| Repository | What it is |
|---|---|
| `smart-agri-tech/smart-agriculture` | this site (Vercel) |
| `smart-agri-tech/field-log-app` | the console, Vue 3, https://app.smart-agriculture.tech (Render static site) |
| `smart-agri-tech/field-log-api` | the API (FastAPI), the Telegram bot (aiogram) and the PostgreSQL schema |

On Render (blueprint `field-log`, region Frankfurt, branch `main`): `field-log-api`, `field-log-bot`, `field-log-db` (PostgreSQL 16). Deploys follow `main`.

Variables that have caused trouble:
- `TELEGRAM_BOT_USERNAME=smartagritech_bot` on **`field-log-api`**: the bot name only, without `@`, never the token. Without it the console Settings page has no "Open Telegram" button.
- `TELEGRAM_TOKEN` on **`field-log-bot`**. The token lives only in the Render dashboard, never in chat or git.

Backend rules (from its `CLAUDE.md`): every row belongs to a farm and is reached only through `app/db.py` inside `with db.farm(farm_id):`; records are never deleted, only discarded; a chat that already has records never moves to another farm on its own. A newly registered farm starts with no plots and adds its own.

Moving a chat and its records from one farm to another is a manual database operation. It was prepared as a script, `move_chat.sql`, which ends with `ROLLBACK` by default (a dry run) and only changes data after you switch the last line to `COMMIT`. The script is not in any repository.

Bot: `/plots`, `/language`, `/help`; after "watered" or "harvested" with no quantity the bot asks for it. Bot texts come from the `UI_Strings` sheet of `data/satech_dun_field_log_sample.xlsx` and reach the database when the service re-seeds on start. It is not confirmed that the re-seed ran in production.

Not in progress: the WhatsApp channel (+34 662 664 202) and the privacy/EU step (delete voice notes after transcription, scrub personal data from logs, download and delete account).

## 11. The SATECH home page: what was done

Branch `claude/satech-landing` (commits `4ce4a66`, `4f06294`, `f6f81d4`), no pull request.

- Replaced the old satellite and IoT content. The audience is cooperatives and farmers; the page has no funding round, P&L or competitor prices.
- Three languages, EN · CA · ES, with one shared switch.
- A block with a button to `/check`, a countdown to 1 January 2027, pilot and pricing, the team, and the contact form (Formspree) with a consent checkbox.
- "Work'n'Roll" is replaced by SATECH everywhere.
- Checked: build, lint, 23 tests, screenshots of `/` at 1280 px and 390 px in three languages, no horizontal scroll and no console errors. Only the top of the CA and ES pages was reviewed by eye.
- Left to do: a pilot panel on the console registration page, a full screenshot pass, a preview deploy, and the decision on a pull request and deploy.
