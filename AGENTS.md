# AGENTS.md

## Project

Astro 7 SSR site for The Cube restaurants in Tarragona. Spanish-first, with menu content translated per route. `output: "server"` with the Vercel adapter.

- Node >= 22.12 (Astro 7 requirement), npm + `package-lock.json`.
- `README.md` is stale Astro starter boilerplate; trust `package.json`, `astro.config.mjs`, and this file.

## Commands

- `npm run dev` — dev server at http://localhost:4321.
- `npm run build` — the only automated check. It does **not** typecheck.
- There are no test, lint, format, or typecheck scripts; `@astrojs/check` is not installed. No CI.
- Verify UI changes manually; there is no single-test command.

## Setup

`.env` is expected to define the credentials used by auth-astro and Supabase:

```sh
AUTH_SECRET=
AUTH_TRUST_HOST=
GOOGLE_CLIENT_ID=
GOOGLE_CLIENT_SECRET=
SUPABASE_URL=
SUPABASE_ANON_KEY=
```

Google OAuth is configured in root `auth.config.js` via `auth-astro`. Deployment is configured for Vercel; `@astrojs/netlify` is installed but unused.

## Routes and architecture

- `/` home; `/frontPage` language chooser (capital P); `/choose` reservation restaurant picker; `/select` location/map picker linked from the wheel.
- Booking: `/thecubeday`, `/thecubefusion`, `/thecubedelafont` all render `src/layouts/Reservation/Reservation.astro`; `/cancel` cancels by confirmation code.
- Menus: `/carta` (es), `/en/menu`, `/cat/carta`, `/fr/menu`, `/al/speisekarte`, `/it/menu`. They share `src/components/Carta/*` and pass `src/data/{menu,enmenu,catmenu,frmenu,almenu,itmenu}.json`. `astro-i18next` is installed but not configured; translations are manual.
- `src/pages/menu.astro` is a separate, unlinked mobile menu using `MenuLayout` + `components/Menu`; don't edit it when changing the live menus.
- Home and wheel exist twice: desktop `components/*` and mobile `components/Mobile/*`. Mirror behavior changes (especially `Wheel/SpeenWheel.astro` vs `Mobile/Wheel/SpeenWheel.astro`).
- Menus are intentionally mobile-only: `Carta/Header` and `Carta/Main` hide at `min-width: 900px`; desktop shows "Disponible en móvil". Don't change that without asking.
- Menu JSON is positional: `Carta/Main/Section.astro` uses `Object.values(data)[id]` and assumes the first three keys are `title`, `icon`, `title2`; `Carta/Main/Main.astro` hardcodes six sections. Reordering keys changes the menu. The cart-init `<script>` is duplicated at the bottom of all six menu pages.

## Gotchas

- Most behavior is in `<script is:inline>` blocks. Astro does not bundle or typecheck them, so `npm run build` won't catch runtime errors. `Layout.astro` loads the Supabase CDN global that these scripts use; `MenuLayout` and `Reservation` do not.
- API endpoints are `/api/reservation.json` and `/api/cancelation.json` (one "l" in cancelation). Both only export `POST` and require an exact `Content-Type: application/json` header.
- `reservation.json.ts` returns 200 with the email payload before checking the Supabase insert error; don't treat that response as proof the row was saved.
- Supabase URL/anon key are hardcoded in `Wheel/SpeenWheel.astro`, `Mobile/Wheel/SpeenWheel.astro`, and `Cancel/Main/Main.astro`; the Resend API key is hardcoded in both API routes. `src/lib/supabase.ts` is the only env-based client. Update every copy if credentials change; use env vars for new secrets.
- Booking rules are split across the date-change and submit handlers in `Reservation.astro`: closed Tue/Wed except Sep 22; lunch 12:00–16:00; dinner 19:00–24:00; De La Font also 00:30–04:00; max 25 people; Spanish phone regex; 14-char code. Keep both handlers in sync.
- The submitted `restaurant` is the subtitle text (`DAY`, `FUSION`, `DE LA FONT`), not the page prop `restaurant="1|2|3"` (styling only). The API email branches and cancel API depend on those names; update them together when adding/renaming a restaurant.
- The wheel requires a Google sign-in and a matching name/`spinned` row from a Google Apps Script sheet, then inserts a code into Supabase `codes`. Reservation/cancel use the Supabase `reservation` table; cancel deletes client-side by code before emailing.
- `src/assets` images are imported as modules; `public` files are referenced by absolute URL (e.g. `/thecubeday.mp4`). Moving a file between them requires updating references.

## Stack and structure
- HTML, SCSS and Javascript.
- BEM CSS for classes and intuitive names such as .section__header__btn--big. As well as SCSS with the & selector.
- For classes button -> btn / input -> inpt.
- Use semantic HTML structure for example articles, main, section, header and try to avoid divs.
- In JavaScript the variables must be in camel case and with .querySelector() and use is:inline always(except in the extreme case you have to use is:module).
- In JavaScript use the best practices.
- Endpoints must be in typescript.

## Way of working
- Do only what is asked: do not add features on your own.
- Small, focused changes; do not rewrite what already works.
- When finished, summarize what you changed and any decisions I should review.

## Memory
- At the start, read `MEMORY.md` to understand the project status and decisions made.
- When finishing a task, update it: current status, important decisions (with their reasoning), and mistakes to avoid.
- Keep it brief (maximum ~50 lines): summarize or remove what is no longer useful.
- If something becomes a permanent rule, propose moving it to `AGENTS.md` instead of leaving it in memory.
- Never store sensitive data (keys, tokens, personal data).

## Limits
Always: respect the code structure, stack, routes logic.
Always: uptade `MEMORY.md` when finish every task.
Ask for: new files, and changes
Never: add dependencies(if its not specified), frameworks

## Verification
Use npm run build and test in the browser whenever you consider necessary.