<script lang="ts">
	import Card from '#lib/components/Card.svelte';
	import Hand from '#lib/components/Hand.svelte';
	import PackTeaser from '#lib/components/PackTeaser.svelte';
	import { hand } from '#lib/cards';
</script>

<svelte:head>
	<title>Tyler Savery</title>
	<!-- PLACEHOLDER — Tyler writes the description -->
	<meta name="description" content="Tyler Savery. Co-founder and CTO, several times over." />
</svelte:head>

<section class="hero" aria-label="The hand">
	<Hand cards={hand} />
</section>

<!-- Class names here avoid Tailwind utility names (`table-row`, `grid`): Tailwind emits any utility it sees in markup. -->
<section id="table" class="on-table" aria-label="On the table">
	<h2>On the table</h2>
	<ul class="cards-grid">
		{#each hand as card (card.slug)}
			<li><Card {card} width="min(280px, 100vw - 32px)" /></li>
		{/each}
	</ul>
</section>

<section class="pack-row" aria-label="The booster pack">
	<PackTeaser />
</section>

<style>
	.hero {
		max-width: 1400px;
		margin: 0 auto;
	}
	.on-table {
		max-width: 1400px;
		margin: 48px auto 0;
		padding: 0 24px;
	}
	h2 {
		margin: 0 0 20px;
		font-family: var(--font-mono);
		font-size: 0.72rem;
		font-weight: 500;
		letter-spacing: 0.18em;
		text-transform: uppercase;
		color: var(--cream-45);
		text-align: center;
	}
	.cards-grid {
		display: grid;
		grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
		gap: 28px 20px;
		justify-items: center;
		margin: 0;
		padding: 0;
		list-style: none;
	}
	.pack-row {
		display: flex;
		justify-content: center;
		padding: 72px 16px 40px;
	}
	@media (max-width: 639px) {
		.on-table {
			margin-top: 24px;
			padding: 0 16px;
		}
		.cards-grid {
			grid-template-columns: 1fr;
		}
		.pack-row {
			padding: 56px 16px 24px;
		}
	}
</style>
