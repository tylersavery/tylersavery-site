# tylersavery-site

Tyler's personal site: a simple, near-text page that sells him. Awards first, client logos in one colour, his three lanes (The Young Astronauts, VerifiedX, Building in the open), a few called-out projects with SURF first, a `/work` list, and a small contact section. Decided 2026-11-30 (direction B); it replaces the card-table concept, which lives on the `card-table` branch. Plan and fact inventory: `~/tybrain/projects/tylersavery-site/plan.md` (§0b rulings and §6 facts still apply; the card system does not).

## Run

- Node 24 (`.nvmrc`); npm 11. npm 10 fails to resolve the vitest peer set.
- `npm run dev` → **http://localhost:3550** (port pinned; never 3000). For Tyler's phone: `npm run dev -- --host 0.0.0.0` → the Mac's tailnet IP (`tailscale ip -4`), port 3550.
- `npm run check`, `npm run build`, `npm test`.
- SvelteKit 3 / Svelte 5 runes / Tailwind 4 / TypeScript. The adapter is configured in `vite.config.ts` (there is no `svelte.config.js`). Lib alias is `#lib`, not `$lib`.

## Layout

- `src/lib/content.ts`: every word and fact on the site. Pages only lay it out.
- `src/lib/Logo.svelte`: one-colour marks from `static/logos/<slug>.svg` (inlined, `currentColor`); falls back to the name in type. `static/logos/SOURCES.md` records where each logo came from.
- `/`: the home page, direction B (dark, awards set large between laurels), picked by Tyler 2026-11-30. A (editorial white) and C (narrow text) are in git history at `230b1ab`.
- `/work`: the full project list, same dark palette.

## Rules

1. **Close to text.** Type does the work. Images are client logos and, at most, real product visuals. No generative-AI imagery, no illustration, no WebGL.
2. **Readable in 20 seconds on a phone.** Readers include founders and investors, and also non-technical people checking who he is: credible and warm, plain language, crypto explained without jargon.
3. **Tyler writes all copy.** Code carries `// PLACEHOLDER — Tyler writes` until his lines land. Don't invent facts, awards, years or product descriptions; leave a line blank rather than guess.
4. **Awards are phrased as his own work** ("work I've led"; he co-founded YA), with no hedging. Only confirmed awards ship: 2× Gold Clio, Cannes Lion (Bronze, Entertainment Lions for Music, 2017, Drake's Views), MTV VMA Best Pop Video (Ariana Grande "Problem", no year), Streamy Best Documentary, Fast Company Most Innovative Companies 2024 (SURF). No web-award slot: none were found. SURF's SXSW 2023 Innovation Awards nod was a finalist place, so if it's ever shown it says "finalist".
5. **Logos are one colour**, black on light or white on dark, from real brand files only.

## Standing rulings

- **No funding, budget or revenue numbers anywhere.** `content.spec.ts` guards it. Cleared proof numbers: YA awards, SURF five years as CTO, HDReye ~176K signups, Tyler Codes ~4K subscribers.
- LION-S stays minimal and ominous: name and role, nothing else.
- No personal or family details unless Tyler adds them.
- Type pairing A: Fraunces / Inter / JetBrains Mono, self-hosted via fontsource.
- GA4 `G-4LYDTTW159` in `src/app.html`.
- The repo is public.

## Ship

- **Repo:** https://github.com/tylersavery/tylersavery-site (public). `card-table` branch keeps the shelved concept.
- **Non-prod:** Vercel project `tylersavery-site` in team `tylersavery87s-projects` → https://tylersavery-site.vercel.app. Deploy after each verified change with `vercel deploy --prod --yes --scope tylersavery87s-projects` (Vercel CLI at `~/Library/pnpm/vercel`): `--prod` only moves the project's own `tylersavery-site.vercel.app` alias while tylersavery.com is still on the old project, and plain preview URLs sit behind a Vercel login. Once the domain moves here, `--prod` is prod: ask first. Git auto-deploys start once the Vercel GitHub App has the repo (bench #2674), then `vercel git connect`.
- **Prod:** `tylersavery.com` + `www`, still attached to the old `tylersavery-website` project in the same team. Moving the domains to `tylersavery-site` is prod: ask Tyler first (`~/bin/drawbridge ask`). Target: live by Fri 2026-12-04.

## Gotchas

- `tsconfig.json` repeats the `#lib` alias under `compilerOptions.paths`: Vite and tsc resolve it from `package.json` `imports`, but svelte-check (4.7) does not, and reports every `#lib` import in a `.svelte` file as missing without it.
- Tailwind 4 emits any utility-looking class name it sees (`table`, `table-row`, `contents`…). Prefer scoped, unambiguous class names.
