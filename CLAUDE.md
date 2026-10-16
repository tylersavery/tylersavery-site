# tylersavery-site

Tyler's personal site rebuilt as a card table: every company and project is an MTG-style trading card. Plan, decisions and content inventory live in the vault: `~/tybrain/projects/tylersavery-site/plan.md` (and `plan.digest.md` for Tyler's review answers).

## Run

- Node 24 (`.nvmrc`); npm 11. npm 10 fails to resolve the vitest peer set.
- `npm run dev` → **http://localhost:3550** (port pinned; never 3000).
- `npm run check`, `npm run build`, `npm test`.
- SvelteKit 3 / Svelte 5 runes / Tailwind 4 / TypeScript. The adapter is configured in `vite.config.ts` (there is no `svelte.config.js`). Lib alias is `#lib`, not `$lib`.

## Rules

1. **Nothing is gated behind play.** Every fact is readable on the card faces with no interaction. The game layer rewards exploring; it never blocks.
2. **Premium tabletop, not casual mobile game.** References: Wingspan, Everdell, Parks, a real MTG frame. Serious type, real product visuals (no generative-AI art), weight.
3. **CSS first.** Cards, fans, flips and foil are CSS 3D. No WebGL anywhere except, maybe, the 404 die.

## Standing rulings (Tyler, 2026-10-16)

- **Tyler writes all copy.** Rules text, flavor text, the spread-thin line. Code carries `// PLACEHOLDER — Tyler writes` until his lines land.
- **No funding or budget numbers anywhere on the site.** No round sizes, no revenue, no contract values. Proof numbers that are cleared: YA awards, SURF five years as CTO, HDReye ~176K signups, Tyler Codes ~4K subscribers.
- LION-S stays "a little more ominous": minimal, no detail.
- Existing visuals only for card art.
- Table surface is dark walnut.
- Repo is public; Easter eggs findable in source is fine.

## Gotchas

- `tsconfig.json` repeats the `#lib` alias under `compilerOptions.paths`: Vite and tsc resolve it from `package.json` `imports`, but svelte-check (4.7) does not, and reports every `#lib` import in a `.svelte` file as missing without it.
