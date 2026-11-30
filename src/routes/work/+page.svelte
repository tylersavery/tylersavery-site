<script lang="ts">
	import { person, projects } from '#lib/content';
</script>

<svelte:head>
	<title>Work · {person.name}</title>
	<meta name="theme-color" content="#fbfaf7" />
</svelte:head>

<main class="page">
	<p class="back"><a href="/">← {person.name}</a></p>
	<h1>Work</h1>
	<!-- PLACEHOLDER — Tyler writes the intro line and every project line. -->
	<p class="sub">
		Companies, clients and things built along the way. Stub: the full page comes after a direction
		is picked.
	</p>

	<ol>
		{#each projects as project (project.slug)}
			<li class:redacted={project.redacted}>
				<span class="name">
					{#if project.href}<a href={project.href}>{project.name}</a>{:else}{project.name}{/if}
				</span>
				<span class="role">{project.role}</span>
				<span class="years">{project.years}</span>
				<span class="line">
					{#if project.redacted}<span class="bar" aria-label="Redacted"
						></span>{:else}{project.line || '—'}{/if}
				</span>
			</li>
		{/each}
	</ol>
</main>

<style>
	:global(body:has(.page)) {
		background: #fbfaf7;
	}
	.page {
		max-width: 960px;
		margin: 0 auto;
		padding: 40px 24px 120px;
		color: #121212;
	}
	.back a {
		color: #6b6b6b;
		text-decoration: none;
		font-size: 0.9rem;
	}
	h1 {
		font-family: var(--font-display);
		font-weight: 400;
		font-size: clamp(2.4rem, 6vw, 4rem);
		letter-spacing: -0.02em;
		margin: 40px 0 8px;
	}
	.sub {
		color: #6b6b6b;
		margin: 0 0 48px;
	}
	ol {
		list-style: none;
		padding: 0;
		margin: 0;
	}
	li {
		display: grid;
		grid-template-columns: 1.3fr 1fr 0.6fr 1.6fr;
		gap: 16px;
		align-items: baseline;
		padding: 16px 0;
		border-top: 1px solid #e4e1da;
	}
	.name {
		font-family: var(--font-display);
		font-size: 1.25rem;
	}
	.name a {
		text-underline-offset: 4px;
	}
	.role,
	.line {
		color: #3a3a3a;
		font-size: 0.95rem;
	}
	.years {
		font-family: var(--font-mono);
		font-size: 0.75rem;
		color: #6b6b6b;
	}
	.bar {
		display: inline-block;
		width: 9em;
		height: 0.9em;
		background: #121212;
		vertical-align: -0.1em;
	}
	@media (max-width: 700px) {
		.page {
			padding-inline: 16px;
		}
		li {
			grid-template-columns: 1fr auto;
			gap: 2px 12px;
		}
		.role {
			grid-column: 1;
		}
		.years {
			grid-column: 2;
			grid-row: 1;
		}
		.line {
			grid-column: 1 / -1;
		}
	}
</style>
