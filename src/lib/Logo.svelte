<script lang="ts">
	// One-colour client and lane marks. SVGs are inlined so they take `currentColor`;
	// a PNG fallback is flattened to the text colour with a filter; with no file yet,
	// the name is set in type so the layout still reads.
	const svgs = import.meta.glob('/static/logos/*.svg', {
		query: '?raw',
		import: 'default',
		eager: true
	}) as Record<string, string>;
	const pngs = new Set(Object.keys(import.meta.glob('/static/logos/*.png')));

	let {
		slug,
		name,
		tone = 'dark',
		scale = 1
	}: { slug: string; name: string; tone?: 'dark' | 'light'; scale?: number } = $props();

	const svg = $derived(svgs[`/static/logos/${slug}.svg`]);
	const png = $derived(pngs.has(`/static/logos/${slug}.png`));
</script>

{#if svg}
	<span class="logo" style:--logo-scale={scale} role="img" aria-label={name}>{@html svg}</span>
{:else if png}
	<img class="logo logo-png" class:light={tone === 'light'} src="/logos/{slug}.png" alt={name} />
{:else}
	<span class="logo logo-text">{name}</span>
{/if}

<style>
	.logo {
		display: inline-flex;
		align-items: center;
		height: calc(var(--logo-h, 28px) * var(--logo-scale, 1));
		max-width: var(--logo-max-w, 140px);
		color: inherit;
	}
	.logo :global(svg) {
		height: 100%;
		width: auto;
		max-width: 100%;
		display: block;
	}
	.logo-png {
		width: auto;
		object-fit: contain;
		filter: brightness(0);
	}
	.logo-png.light {
		filter: brightness(0) invert(1);
	}
	.logo-text {
		font-family: var(--font-display);
		font-weight: 600;
		font-size: calc(var(--logo-h, 28px) * 0.62);
		letter-spacing: -0.01em;
		white-space: nowrap;
		max-width: none;
	}
</style>
