<script lang="ts">
	import Card from './Card.svelte';
	import type { Card as CardData } from '#lib/cards/types';

	interface Props {
		cards: CardData[];
	}

	let { cards }: Props = $props();

	// Phases: deal (cards fly in) → tapped (each turns 90°) → line (the copy fades in).
	// Reduced motion skips straight to a fanned, untapped hand with the line visible.
	let dealt = $state(false);
	let tapped = $state(false);
	let showLine = $state(false);
	let reduced = $state(false);
	let instant = $state(false);
	let coarse = $state(false);
	let lifted = $state<string | null>(null);

	const DEAL_MS = 650;
	const DEAL_STAGGER = 90;
	const TAP_MS = 420;
	const TAP_STAGGER = 130;

	$effect(() => {
		const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
		coarse = window.matchMedia('(pointer: coarse)').matches;
		reduced = mq.matches;
		// ?phase=tapped jumps to the end state with no transitions: for screenshots and OG renders.
		if (new URLSearchParams(window.location.search).get('phase') === 'tapped') {
			instant = true;
			dealt = true;
			tapped = true;
			showLine = true;
			return;
		}
		if (reduced) {
			dealt = true;
			showLine = true;
			return;
		}
		const timers: number[] = [];
		timers.push(window.setTimeout(() => (dealt = true), 60));
		const dealDone = 60 + DEAL_MS + DEAL_STAGGER * cards.length;
		timers.push(window.setTimeout(() => (tapped = true), dealDone + 250));
		const tapDone = dealDone + 250 + TAP_MS + TAP_STAGGER * cards.length;
		timers.push(window.setTimeout(() => (showLine = true), tapDone + 100));
		return () => timers.forEach((t) => window.clearTimeout(t));
	});

	// Touch at fan widths: first tap lifts (and untaps) the card, second tap follows the link.
	function onSlotClick(e: MouseEvent, slug: string) {
		if (!coarse || window.innerWidth < 640) return;
		if (lifted !== slug) {
			e.preventDefault();
			lifted = slug;
		}
	}

	const mid = $derived((cards.length - 1) / 2);
</script>

<div class="hand" class:dealt class:tapped class:reduced class:instant style="--n:{cards.length}">
	<ul class="fan">
		{#each cards as card, i (card.slug)}
			<li
				class="slot"
				class:lifted={lifted === card.slug}
				style="--i:{i}; --d:{i - mid}; --rot:{(i - mid) * 9}deg; --ty:{Math.abs(i - mid) * Math.abs(i - mid) * 11}px; --z-fan:{i + 1}; --z-tapped:{cards.length - i}; --deal-delay:{DEAL_STAGGER * i}ms; --tap-delay:{TAP_STAGGER * i}ms"
				onclickcapture={(e) => onSlotClick(e, card.slug)}
			>
				<Card {card} width="var(--hand-card-w)" />
			</li>
		{/each}
	</ul>
	<p class="line" class:show={showLine}>
		[Tyler's line about being spread thin goes here. Two sentences. Every card in the hand is tapped.]
	</p>
</div>

<style>
	.hand {
		--hand-card-w: 300px;
		--hand-card-h: calc(var(--hand-card-w) * 88 / 63);
		/* Horizontal distance between neighbouring cards; --tx derives from it so the breakpoints can shrink it. */
		--spread: 150px;
		position: relative;
		width: 100%;
		max-width: 100vw;
		overflow: hidden;
		padding: 40px 0 0;
	}

	.fan {
		position: relative;
		height: calc(var(--hand-card-h) + 120px);
		margin: 0;
		padding: 0;
		list-style: none;
	}

	.slot {
		position: absolute;
		left: 50%;
		top: 40px;
		width: var(--hand-card-w);
		margin-left: calc(var(--hand-card-w) / -2);
		/* Fanned: the card to the right sits on top, so each name (top-left) shows.
		   Tapped: the card to the left sits on top, so each title bar (now the right strip) shows. */
		z-index: var(--z-fan);
		--tx: calc(var(--d) * var(--spread));
		--lift: 0px;
		--tap: 0deg;
		--scale: 1;
		transform: translate(var(--tx), calc(var(--ty) + var(--lift))) rotate(calc(var(--rot) + var(--tap)))
			scale(var(--scale));
		transform-origin: 50% 50%;
		transition:
			transform var(--tap-ms, 420ms) cubic-bezier(0.2, 0.8, 0.2, 1) var(--tap-delay),
			z-index 0s;
	}
	.hand.instant .slot,
	.hand.instant .line {
		transition: none !important;
	}

	/* Before the deal: below the table edge, straight. */
	.hand:not(.dealt):not(.reduced) .slot {
		transform: translate(0, 120vh) rotate(0deg);
		transition: none;
	}
	.hand.dealt:not(.tapped) .slot {
		transition: transform 650ms cubic-bezier(0.2, 0.9, 0.2, 1) var(--deal-delay);
	}

	/* Tapped: turned 90° like a permanent that has been used this turn. */
	.hand.tapped .slot {
		--tap: 90deg;
		z-index: var(--z-tapped);
	}

	/* Hover, focus or a first touch untaps and lifts the card above its neighbours. */
	.hand .slot:hover,
	.hand .slot:focus-within,
	.hand .slot.lifted {
		--tap: 0deg;
		--lift: -56px;
		--scale: 1.04;
		z-index: 30;
		transition-delay: 0s;
	}

	.line {
		max-width: 44rem;
		margin: 8px auto 0;
		padding: 0 16px;
		text-align: center;
		font-family: var(--font-display);
		font-size: clamp(1.25rem, 1rem + 1.2vw, 1.75rem);
		font-weight: 400;
		line-height: 1.35;
		color: var(--cream-70);
		opacity: 0;
		transform: translateY(8px);
		transition:
			opacity 700ms ease-out,
			transform 700ms ease-out;
	}
	.line.show {
		opacity: 1;
		transform: none;
	}

	@media (max-width: 1100px) {
		.hand {
			--hand-card-w: 260px;
			--spread: 124px;
		}
	}
	@media (max-width: 900px) {
		.hand {
			--hand-card-w: 180px;
			--spread: 80px;
		}
	}

	/* Phone: a held hand doesn't fit. A scroll-snap row, slightly askew, no deal, no tap. */
	@media (max-width: 639px) {
		.hand {
			--hand-card-w: 240px;
			padding-top: 24px;
		}
		.fan {
			display: flex;
			height: auto;
			gap: 16px;
			padding: 16px 16px 28px;
			overflow-x: auto;
			scroll-snap-type: x mandatory;
			-webkit-overflow-scrolling: touch;
			scrollbar-width: none;
		}
		.fan::-webkit-scrollbar {
			display: none;
		}
		.slot,
		.hand:not(.dealt):not(.reduced) .slot,
		.hand.dealt:not(.tapped) .slot,
		.hand.tapped .slot {
			position: static;
			flex: 0 0 var(--hand-card-w);
			margin-left: 0;
			scroll-snap-align: center;
			transform: rotate(calc(var(--d) * 1.2deg));
			transition: none;
		}
		.slot:nth-child(even) {
			transform: rotate(calc(var(--d) * -1.2deg));
		}
		.line {
			opacity: 1;
			transform: none;
			transition: none;
		}
	}

	@media (prefers-reduced-motion: reduce) {
		.slot,
		.hand .slot {
			transition: none !important;
		}
		.line {
			transition: none;
		}
	}
</style>
