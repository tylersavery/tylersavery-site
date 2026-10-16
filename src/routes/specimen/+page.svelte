<script lang="ts">
	import Card from '#lib/components/Card.svelte';
	import { all } from '#lib/cards';
</script>

<svelte:head>
	<title>Set list</title>
	<meta name="robots" content="noindex" />
</svelte:head>

<!-- Dev page: every card in the set at the two sizes that matter. -->
<div class="setlist">
	<h1>Set list · {all.length} cards</h1>
	{#each all as card (card.slug)}
		<section id={card.slug}>
			<h2>{card.number} · {card.name}</h2>
			<div class="row">
				<Card {card} width="min(420px, 100vw - 32px)" />
				<Card {card} width="220px" />
			</div>
		</section>
	{/each}
</div>

<style>
	.setlist {
		padding: 24px 16px 64px;
	}
	h1,
	h2 {
		font-family: var(--font-mono);
		font-size: 12px;
		font-weight: 500;
		letter-spacing: 0.14em;
		text-transform: uppercase;
		color: var(--cream-45);
	}
	h1 {
		margin: 0 0 24px;
		text-align: center;
	}
	h2 {
		margin: 0 0 18px;
	}
	section {
		max-width: 760px;
		margin: 0 auto 56px;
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
