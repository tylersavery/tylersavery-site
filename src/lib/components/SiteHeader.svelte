<header class="site-header">
	<a class="name" href="/">Tyler Savery</a>
	<nav aria-label="Site">
		<a href="/#table">Cards</a>
		<a href="/pack">Pack</a>
		<a href="/board">Board</a>
		<a href="/about">About</a>
		<a href="/contact">Contact</a>
	</nav>
</header>

<style>
	.site-header {
		display: flex;
		align-items: baseline;
		justify-content: space-between;
		gap: 16px;
		padding: 20px 24px 0;
		max-width: 1400px;
		margin: 0 auto;
	}
	.name {
		font-family: var(--font-display);
		font-size: 1.25rem;
		font-weight: 600;
		letter-spacing: -0.01em;
		color: var(--cream);
		text-decoration: none;
		white-space: nowrap;
	}
	nav {
		display: flex;
		flex-wrap: wrap;
		gap: 4px 18px;
		justify-content: flex-end;
	}
	nav a {
		font-family: var(--font-mono);
		font-size: 0.72rem;
		letter-spacing: 0.12em;
		text-transform: uppercase;
		color: var(--cream-70);
		text-decoration: none;
	}
	nav a:hover,
	nav a:focus-visible {
		color: var(--gold);
	}
	@media (max-width: 639px) {
		.site-header {
			padding: 16px 16px 0;
		}
		nav {
			gap: 4px 12px;
		}
		nav a {
			font-size: 0.66rem;
		}
	}
</style>
