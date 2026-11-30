<script lang="ts">
	// Review page while Tyler picks a direction; the chosen one becomes `/` and the rest go.
	const directions = [
		{
			href: '/a',
			name: 'A · Editorial',
			line: 'White page. Awards as a row of five, clients in a logo grid, three lanes side by side.'
		},
		{
			href: '/b',
			name: 'B · Dark',
			line: 'Awards first, set huge between laurels. White logos in a band, lanes as numbered rows.'
		},
		{
			href: '/c',
			name: 'C · Text',
			line: 'One narrow column, close to plain text. Logos small and inline.'
		}
	];
</script>

<svelte:head>
	<title>tylersavery.com · three directions</title>
</svelte:head>

<main class="page">
	<h1>tylersavery.com</h1>
	<p>
		Three directions for the new home page. Same content, different layout. All copy is placeholder.
	</p>
	<ul>
		{#each directions as d (d.href)}
			<li>
				<a href={d.href}><strong>{d.name}</strong></a>
				<span>{d.line}</span>
			</li>
		{/each}
		<li><a href="/work"><strong>/work</strong></a><span>Stub of the full project list.</span></li>
	</ul>
</main>

<style>
	.page {
		max-width: 36rem;
		margin: 0 auto;
		padding: 64px 16px;
		line-height: 1.6;
	}
	h1 {
		font-family: var(--font-display);
		font-weight: 500;
	}
	ul {
		list-style: none;
		padding: 0;
	}
	li {
		display: grid;
		gap: 2px;
		padding: 14px 0;
		border-top: 1px solid #ddd;
	}
	span {
		color: #666;
	}
</style>
