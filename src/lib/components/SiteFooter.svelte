<script lang="ts">
	import MeepleTray from './MeepleTray.svelte';
</script>

<footer class="site-footer">
	<MeepleTray />
	<nav aria-label="Elsewhere">
		<a href="mailto:hi@tylersavery.com">hi@tylersavery.com</a>
		<a href="https://www.youtube.com/@TylerCodes" rel="me">YouTube</a>
		<a href="https://github.com/tylersavery" rel="me">GitHub</a>
	</nav>
</footer>

<style>
	.site-footer {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		justify-content: space-between;
		gap: 16px 24px;
		max-width: 1400px;
		margin: 0 auto;
		padding: 40px 24px 36px;
	}
	nav {
		display: flex;
		flex-wrap: wrap;
		gap: 6px 20px;
	}
	nav a {
		font-family: var(--font-mono);
		font-size: 0.72rem;
		letter-spacing: 0.1em;
		text-transform: uppercase;
		color: var(--cream-70);
		text-decoration: none;
	}
	nav a:hover,
	nav a:focus-visible {
		color: var(--gold);
	}
	@media (max-width: 639px) {
		.site-footer {
			padding: 32px 16px 28px;
		}
	}
</style>
