<script lang="ts">
	import { moreWork, person } from '#lib/content';
	import { linkAttrs } from '#lib/links';
</script>

<svelte:head>
	<title>More work · {person.name}</title>
	<meta name="theme-color" content="#0b0b0c" />
</svelte:head>

<div class="page">
	<header class="top wrap">
		<a href="/" class="mark">{person.name}</a>
		<nav>
			<a href="/work" aria-current="page">Work</a>
			<a href="/#contact">Contact</a>
		</nav>
	</header>

	<main class="wrap">
		<h1>More work</h1>
		<!-- PLACEHOLDER — Tyler writes the intro line and every project line. -->
		<p class="sub">Companies, clients and things built along the way.</p>

		<ol>
			{#each moreWork as project (project.slug)}
				<li>
					<span class="name">
						{#if project.href}<a href={project.href} {...linkAttrs(project.href)}>{project.name}</a
							>{:else}{project.name}{/if}
					</span>
					<span class="role">{project.role}</span>
					<span class="years">{project.years}</span>
					<span class="line">
						{#if project.redacted}<span class="bar" aria-label="Redacted"
							></span>{:else}{project.line}{#if project.links}<span class="links"
									>{#each project.links as link (link.href)}<a
											href={link.href}
											{...linkAttrs(link.href)}>{link.label}</a
										>{/each}</span
								>{/if}{/if}
					</span>
				</li>
			{/each}
		</ol>
	</main>
</div>

<style>
	.page {
		--ink: #f3f1ec;
		--muted: #8b8a86;
		--rule: #26262a;
		--gold: #d8c08a;
		background: #0b0b0c;
		color: var(--ink);
		min-height: 100vh;
	}
	.wrap {
		max-width: 1200px;
		margin: 0 auto;
		padding-inline: 32px;
	}
	.top {
		display: flex;
		justify-content: space-between;
		padding-block: 28px;
	}
	.mark {
		text-decoration: none;
		font-weight: 600;
		letter-spacing: 0.02em;
	}
	.top nav {
		display: flex;
		gap: 28px;
	}
	.top nav a {
		text-decoration: none;
		color: var(--muted);
	}
	.top nav a[aria-current='page'] {
		color: var(--ink);
	}
	main {
		padding-block: 48px 120px;
	}
	h1 {
		font-family: var(--font-display);
		font-weight: 300;
		font-size: clamp(2.6rem, 7vw, 5rem);
		letter-spacing: -0.03em;
		line-height: 1;
		margin: 0 0 16px;
	}
	.sub {
		color: var(--muted);
		margin: 0 0 56px;
	}
	ol {
		list-style: none;
		padding: 0;
		margin: 0;
	}
	li {
		display: grid;
		grid-template-columns: 1.3fr 1fr 0.5fr 1.6fr;
		gap: 20px;
		align-items: baseline;
		padding: 18px 0;
		border-top: 1px solid var(--rule);
	}
	li:last-child {
		border-bottom: 1px solid var(--rule);
	}
	.name {
		font-family: var(--font-display);
		font-size: 1.35rem;
		letter-spacing: -0.01em;
	}
	.name a {
		text-underline-offset: 4px;
		text-decoration-color: var(--gold);
	}
	.role,
	.line {
		color: #c9c7c1;
		font-size: 0.95rem;
	}
	.years {
		font-family: var(--font-mono);
		font-size: 0.75rem;
		color: var(--gold);
	}
	.links {
		display: inline-flex;
		gap: 14px;
		margin-left: 12px;
	}
	.links a {
		color: var(--ink);
		text-underline-offset: 3px;
		text-decoration-color: var(--gold);
	}
	.bar {
		display: inline-block;
		width: 9em;
		height: 0.9em;
		background: var(--ink);
		vertical-align: -0.1em;
	}
	@media (max-width: 700px) {
		.wrap {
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
		.line:empty {
			display: none;
		}
		.links {
			margin-left: 0;
			display: flex;
			margin-top: 4px;
		}
	}

	/* Links go gold on hover with a quick fade. Last in the sheet, and [href] matches the specificity of the
	   section rules that set link colours, so this wins on order. Links that are already gold go to ink. */
	.page a[href] {
		transition:
			color 0.15s ease,
			text-decoration-color 0.15s ease,
			border-color 0.15s ease;
	}
	.page a[href]:hover {
		color: var(--gold);
		text-decoration-color: var(--gold);
	}
</style>
