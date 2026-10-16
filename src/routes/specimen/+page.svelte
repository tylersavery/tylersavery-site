<script lang="ts">
	import { page } from '$app/state';
	import Card from '#lib/components/Card.svelte';
	import { verifiedx } from '#lib/cards/verifiedx';

	const pairings = [
		{ id: 'a', label: 'A — Fraunces · Inter · JetBrains Mono' },
		{ id: 'b', label: 'B — Cormorant Garamond · Source Sans 3 · IBM Plex Mono' },
		{ id: 'c', label: 'C — Instrument Serif · Instrument Sans · Geist Mono' }
	];

	const only = $derived(page.url.searchParams.get('only'));
	const shown = $derived(only ? pairings.filter((p) => p.id === only) : pairings);
</script>

<svelte:head>
	<title>Specimen · VerifiedX</title>
	<meta name="robots" content="noindex" />
</svelte:head>

<main class="tabletop">
	<h1>Specimen · VerifiedX</h1>

	{#each shown as p (p.id)}
		<section id={p.id} class="pair pair-{p.id}">
			<h2>{p.label}</h2>
			<div class="row">
				<Card card={verifiedx} width="min(420px, 100vw - 32px)" />
				<Card card={verifiedx} width="220px" />
			</div>
		</section>
	{/each}
</main>

<style>
	.tabletop {
		min-height: 100vh;
		padding: 32px 16px 64px;
		color: #e9dcc7;
	}
	h1 {
		margin: 0 0 24px;
		font-family: var(--font-mono);
		font-size: 12px;
		font-weight: 500;
		letter-spacing: 0.18em;
		text-transform: uppercase;
		opacity: 0.6;
		text-align: center;
	}
	.pair {
		max-width: 760px;
		margin: 0 auto 56px;
	}
	h2 {
		margin: 0 0 18px;
		font-family: var(--font-mono);
		font-size: 12px;
		font-weight: 500;
		letter-spacing: 0.12em;
		text-transform: uppercase;
		opacity: 0.75;
	}
	.row {
		display: flex;
		align-items: flex-end;
		gap: 40px;
	}
	@media (max-width: 760px) {
		.row {
			flex-direction: column;
			align-items: center;
		}
		h2 {
			text-align: center;
		}
	}
</style>
