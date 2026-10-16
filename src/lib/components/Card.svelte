<script lang="ts">
	import { LANGS, type Card } from '#lib/cards/types';

	interface Props {
		card: Card;
		href?: string;
		/** Any CSS length. Everything on the card scales from it. */
		width?: string;
	}

	let { card, href = `/card/${card.slug}`, width = '320px' }: Props = $props();

	let px = $state(0.5);
	let py = $state(0.5);
	let active = $state(false);
	let reduced = $state(false);

	$effect(() => {
		const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
		reduced = mq.matches;
		const onChange = () => (reduced = mq.matches);
		mq.addEventListener('change', onChange);
		return () => mq.removeEventListener('change', onChange);
	});

	function move(e: PointerEvent) {
		if (reduced) return;
		const r = (e.currentTarget as HTMLElement).getBoundingClientRect();
		px = Math.min(1, Math.max(0, (e.clientX - r.left) / r.width));
		py = Math.min(1, Math.max(0, (e.clientY - r.top) / r.height));
		active = true;
	}

	function leave() {
		active = false;
		px = 0.5;
		py = 0.5;
	}

	const tiltY = $derived((px - 0.5) * 2 * 10);
	const tiltX = $derived(-(py - 0.5) * 2 * 10);
	const collector = $derived(
		[card.since, card.role.toLowerCase(), card.number].filter(Boolean).join(' · ')
	);
	const isSaga = $derived(card.kind === 'saga' && !!card.chapters?.length);
	const artStyle = $derived(
		`--art-pos:${card.art.position ?? 'center'}; --art-fit:${card.art.fit ?? 'cover'}; --art-bg:${card.art.bg ?? '#000'}`
	);
</script>

<a
	class="card"
	class:active
	class:foil={card.foil}
	{href}
	style="--card-w:{width}; --px:{px}; --py:{py}; --tx:{tiltX}; --ty:{tiltY}; --active:{active
		? 1
		: 0}; --accent:{card.accent}"
	onpointermove={move}
	onpointerleave={leave}
	onpointercancel={leave}
>
	<div class="frame">
		<div class="inner">
			<header class="bar title">
				<span class="name">{card.name}</span>
				<span class="pips">
					{#each card.stack as lang (lang)}
						<span
							class="pip"
							style="--pip:{LANGS[lang].color}; --pip-ink:{LANGS[lang].ink}"
							title={LANGS[lang].name}>{LANGS[lang].glyph}</span
						>
					{/each}
				</span>
			</header>

			<div class="art" style={artStyle}>
				<img src={card.art.src} alt={card.art.alt} decoding="async" />
			</div>

			<div class="bar type">
				<span class="type-text">{card.typeLine}</span>
				<span class="set set-{card.rarity}" title={card.rarity}><span></span></span>
			</div>

			<div class="text" class:saga={isSaga}>
				<p class="rules">{card.rules}</p>
				{#if isSaga}
					<ol class="chapters">
						{#each card.chapters ?? [] as chapter, i (i)}
							<li>{chapter}</li>
						{/each}
					</ol>
				{/if}
				{#if card.flavor}
					<p class="flavor">{card.flavor}</p>
				{/if}
			</div>

			<footer class="foot">
				<span class="collector">{collector}</span>
			</footer>

			{#if isSaga}
				<span class="pt single">
					<b>{card.power.value}</b><small>{card.power.label}</small>
				</span>
			{:else}
				<span class="pt">
					<b>{card.power.value}</b><small>{card.power.label}</small>
					<i>/</i>
					<b>{card.toughness.value}</b><small>{card.toughness.label}</small>
				</span>
			{/if}
		</div>
	</div>
	<div class="sheen" aria-hidden="true"></div>
	{#if card.foil}
		<div class="foilfx" aria-hidden="true"></div>
	{/if}
</a>

<style>
	.card {
		--u: calc(var(--card-w) / 100);
		--ink: #141210;
		--bar: color-mix(in oklab, var(--accent) 26%, #efe8d8);
		--box: color-mix(in oklab, var(--accent) 9%, #f0eadd);
		--frame-hi: color-mix(in oklab, var(--accent) 62%, white);
		--frame-lo: color-mix(in oklab, var(--accent) 55%, black);

		position: relative;
		display: block;
		width: var(--card-w);
		aspect-ratio: 63 / 88;
		border-radius: calc(4.5 * var(--u));
		overflow: hidden;
		isolation: isolate;
		color: var(--ink);
		text-decoration: none;
		font-family: var(--font-body, system-ui, sans-serif);
		transform: perspective(1200px) rotateX(calc(var(--tx) * 1deg)) rotateY(calc(var(--ty) * 1deg));
		transition:
			transform 0.18s ease-out,
			box-shadow 0.25s ease-out;
		box-shadow:
			0 calc(2 * var(--u)) calc(5 * var(--u)) rgba(0, 0, 0, 0.5),
			0 calc(0.4 * var(--u)) calc(1 * var(--u)) rgba(0, 0, 0, 0.4);
		will-change: transform;
		-webkit-tap-highlight-color: transparent;
	}
	.card.active {
		box-shadow:
			0 calc(6 * var(--u)) calc(14 * var(--u)) rgba(0, 0, 0, 0.55),
			0 calc(1 * var(--u)) calc(2 * var(--u)) rgba(0, 0, 0, 0.4);
	}
	.card:focus-visible {
		outline: calc(0.8 * var(--u)) solid #f3d58a;
		outline-offset: calc(0.6 * var(--u));
	}

	/* Bevelled frame in the card's accent colour. */
	.frame {
		position: absolute;
		inset: 0;
		padding: calc(3.4 * var(--u));
		border-radius: inherit;
		background: linear-gradient(165deg, var(--frame-hi) 0%, var(--accent) 38%, var(--frame-lo) 100%);
		box-shadow:
			inset 0 0 0 calc(0.5 * var(--u)) rgba(255, 255, 255, 0.16),
			inset 0 calc(-1.2 * var(--u)) calc(2 * var(--u)) rgba(0, 0, 0, 0.35),
			inset 0 calc(1 * var(--u)) calc(1.5 * var(--u)) rgba(255, 255, 255, 0.12);
	}
	.frame::before {
		content: '';
		position: absolute;
		inset: 0;
		border-radius: inherit;
		background-image: var(--paper);
		opacity: 0.35;
		mix-blend-mode: multiply;
		pointer-events: none;
	}

	/* Black inner border that every zone sits in. */
	.inner {
		position: relative;
		height: 100%;
		display: flex;
		flex-direction: column;
		gap: calc(1.1 * var(--u));
		padding: calc(1.5 * var(--u));
		border-radius: calc(2 * var(--u));
		background: #0d0c0b;
		box-shadow: inset 0 0 0 1px rgba(255, 255, 255, 0.07);
	}

	.bar {
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: calc(2 * var(--u));
		padding: 0 calc(2.2 * var(--u));
		border-radius: calc(1.2 * var(--u));
		background-color: var(--bar);
		background-image: var(--paper);
		background-blend-mode: multiply;
		box-shadow:
			inset 0 0 0 1px rgba(0, 0, 0, 0.4),
			inset 0 1px 0 rgba(255, 255, 255, 0.55),
			inset 0 -1px 0 rgba(0, 0, 0, 0.12);
	}
	.title {
		height: calc(8.6 * var(--u));
		flex: 0 0 auto;
	}
	.name {
		font-family: var(--font-display, Georgia, serif);
		font-weight: 600;
		font-size: calc(5.4 * var(--u) * var(--display-scale, 1));
		letter-spacing: -0.01em;
		line-height: 1;
		white-space: nowrap;
		overflow: hidden;
		text-overflow: ellipsis;
		text-shadow: 0 1px 0 rgba(255, 255, 255, 0.35);
	}
	.pips {
		display: flex;
		gap: calc(0.9 * var(--u));
		flex: 0 0 auto;
	}
	.pip {
		width: calc(6.2 * var(--u));
		height: calc(6.2 * var(--u));
		border-radius: 50%;
		display: grid;
		place-items: center;
		color: var(--pip-ink);
		font-family: var(--font-mono, ui-monospace, monospace);
		font-weight: 700;
		font-size: calc(2.5 * var(--u));
		line-height: 1;
		background: radial-gradient(
			circle at 35% 28%,
			color-mix(in oklab, var(--pip) 72%, white) 0%,
			var(--pip) 45%,
			color-mix(in oklab, var(--pip) 72%, black) 100%
		);
		box-shadow:
			0 1px 0 rgba(0, 0, 0, 0.55),
			inset 0 -1px 1px rgba(0, 0, 0, 0.35),
			inset 0 1px 0 rgba(255, 255, 255, 0.35);
	}

	.art {
		flex: 0 0 auto;
		aspect-ratio: 11 / 8;
		margin: 0 calc(0.4 * var(--u));
		background: #000;
		overflow: hidden;
		box-shadow:
			inset 0 0 0 1px rgba(0, 0, 0, 0.8),
			0 0 0 1px rgba(255, 255, 255, 0.08);
	}
	.art {
		background: var(--art-bg, #000);
	}
	.art img {
		display: block;
		width: 100%;
		height: 100%;
		object-fit: var(--art-fit, cover);
		object-position: var(--art-pos, center);
	}

	.type {
		height: calc(7 * var(--u));
		flex: 0 0 auto;
	}
	.type-text {
		font-weight: 600;
		font-size: calc(3.1 * var(--u) * var(--body-scale, 1));
		letter-spacing: 0;
		white-space: nowrap;
		overflow: hidden;
		text-overflow: ellipsis;
	}

	/* Set symbol: a hexagon whose colour is the rarity. */
	.set {
		--hex: polygon(50% 0, 100% 25%, 100% 75%, 50% 100%, 0 75%, 0 25%);
		flex: 0 0 auto;
		width: calc(5.2 * var(--u));
		height: calc(5.8 * var(--u));
		clip-path: var(--hex);
		background: rgba(0, 0, 0, 0.75);
		display: grid;
		place-items: center;
	}
	.set > span {
		width: calc(4 * var(--u));
		height: calc(4.5 * var(--u));
		clip-path: var(--hex);
		background: var(--set-bg);
	}
	.set-mythic {
		--set-bg: linear-gradient(160deg, #ffb24d 0%, #f26a1f 55%, #a8320a 100%);
	}
	.set-rare {
		--set-bg: linear-gradient(160deg, #f6e3a1 0%, #c9a227 55%, #7d5f10 100%);
	}
	.set-uncommon {
		--set-bg: linear-gradient(160deg, #eef1f4 0%, #a8b0b8 55%, #5e666e 100%);
	}
	.set-common {
		--set-bg: linear-gradient(160deg, #3a3a3a 0%, #151515 100%);
	}

	.text {
		flex: 1 1 auto;
		min-height: 0;
		display: flex;
		flex-direction: column;
		gap: calc(1.5 * var(--u));
		padding: calc(2 * var(--u)) calc(2.4 * var(--u)) calc(5.5 * var(--u));
		border-radius: calc(1 * var(--u));
		background-color: var(--box);
		background-image: var(--paper);
		background-blend-mode: multiply;
		box-shadow:
			inset 0 0 0 1px rgba(0, 0, 0, 0.35),
			inset 0 1px 0 rgba(255, 255, 255, 0.5);
		overflow: hidden;
		font-size: calc(3.5 * var(--u) * var(--body-scale, 1));
		line-height: 1.32;
	}
	.rules {
		margin: 0;
	}
	.flavor {
		margin: 0;
		padding-top: calc(1.4 * var(--u));
		border-top: 1px solid rgba(0, 0, 0, 0.16);
		font-family: var(--font-display, Georgia, serif);
		font-style: italic;
		font-size: calc(3.6 * var(--u) * var(--display-scale, 1));
		opacity: 0.86;
	}

	/* Saga: chapters listed like the real card type, roman numerals in the display face. */
	.text.saga {
		gap: calc(1 * var(--u));
		font-size: calc(3.1 * var(--u) * var(--body-scale, 1));
	}
	.chapters {
		margin: 0;
		padding: 0;
		list-style: none;
		display: flex;
		flex-direction: column;
		gap: calc(0.5 * var(--u));
	}
	.chapters li {
		padding: calc(0.5 * var(--u)) 0 0;
		border-top: 1px solid rgba(0, 0, 0, 0.12);
		font-size: calc(2.9 * var(--u) * var(--body-scale, 1));
		line-height: 1.25;
	}
	.text.saga .flavor {
		font-size: calc(3.2 * var(--u) * var(--display-scale, 1));
	}

	.foot {
		flex: 0 0 auto;
		height: calc(3.6 * var(--u));
		display: flex;
		align-items: center;
		padding: 0 calc(1 * var(--u));
	}
	.collector {
		max-width: 58%;
		font-family: var(--font-mono, ui-monospace, monospace);
		font-size: calc(2.2 * var(--u));
		letter-spacing: 0.06em;
		text-transform: uppercase;
		color: rgba(255, 255, 255, 0.62);
		white-space: nowrap;
		overflow: hidden;
		text-overflow: ellipsis;
	}

	/* Power / toughness box, overlapping the bottom of the text box like the real thing. */
	.pt {
		position: absolute;
		right: calc(2.4 * var(--u));
		bottom: calc(3.6 * var(--u));
		display: flex;
		align-items: baseline;
		gap: calc(0.9 * var(--u));
		padding: calc(0.9 * var(--u)) calc(2 * var(--u)) calc(0.8 * var(--u));
		border-radius: calc(1.2 * var(--u));
		background-color: var(--bar);
		background-image: var(--paper);
		background-blend-mode: multiply;
		box-shadow:
			inset 0 0 0 1px rgba(0, 0, 0, 0.45),
			inset 0 1px 0 rgba(255, 255, 255, 0.5),
			0 1px calc(0.6 * var(--u)) rgba(0, 0, 0, 0.45);
		font-family: var(--font-display, Georgia, serif);
		line-height: 1;
	}
	.pt b {
		font-weight: 700;
		font-size: calc(4.8 * var(--u) * var(--display-scale, 1));
	}
	.pt small {
		margin-left: calc(0.6 * var(--u));
		font-family: var(--font-mono, ui-monospace, monospace);
		font-size: calc(2 * var(--u));
		letter-spacing: 0.06em;
		text-transform: uppercase;
		opacity: 0.7;
	}
	.pt i {
		font-style: normal;
		font-size: calc(4.2 * var(--u));
		opacity: 0.45;
	}

	/* Glare that follows the pointer. */
	.sheen {
		position: absolute;
		inset: 0;
		border-radius: inherit;
		pointer-events: none;
		mix-blend-mode: overlay;
		opacity: calc(0.28 + var(--active) * 0.55);
		background: radial-gradient(
			farthest-corner circle at calc(var(--px) * 100%) calc(var(--py) * 100%),
			rgba(255, 255, 255, 0.6) 0%,
			rgba(255, 255, 255, 0.18) 22%,
			rgba(0, 0, 0, 0.22) 85%
		);
		transition: opacity 0.3s ease-out;
	}

	/* Holofoil, only on foil cards, kept off the text box. */
	.foilfx {
		position: absolute;
		inset: 0;
		border-radius: inherit;
		pointer-events: none;
		mix-blend-mode: color-dodge;
		opacity: calc(0.14 + var(--active) * 0.24);
		background-image: repeating-linear-gradient(
			calc(110deg + var(--ty) * 2deg),
			#ff6b6b 0%,
			#ffd93d 8%,
			#6bffb8 16%,
			#6bc5ff 24%,
			#c86bff 32%,
			#ff6b6b 40%
		);
		background-size: 300% 300%;
		background-position: calc(var(--px) * 100%) calc(var(--py) * 100%);
		filter: brightness(0.55) contrast(1.6) saturate(0.75) blur(1px);
		mask-image: linear-gradient(to bottom, #000 0%, #000 52%, transparent 70%);
		transition: opacity 0.3s ease-out;
	}

	@media (prefers-reduced-motion: reduce) {
		.card {
			transform: none !important;
			transition: none;
		}
		.sheen,
		.foilfx {
			transition: none;
			background-position: 50% 50%;
		}
		.sheen {
			opacity: 0.3;
		}
		.foilfx {
			opacity: 0.16;
		}
	}
</style>
