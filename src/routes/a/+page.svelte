<script lang="ts">
	import Logo from '#lib/Logo.svelte';
	import {
		awards,
		awardsLead,
		clients,
		contact,
		creative,
		creativeTitle,
		featured,
		lanes,
		person
	} from '#lib/content';
</script>

<svelte:head>
	<title>{person.name}</title>
	<meta name="theme-color" content="#fbfaf7" />
</svelte:head>

<div class="page">
	<header class="top wrap">
		<a href="/a" class="mark">{person.name}</a>
		<nav>
			<a href="/work">Work</a>
			<a href="#contact">Contact</a>
		</nav>
	</header>

	<section class="hero wrap">
		<h1>{person.headline}</h1>
		<p class="intro">{person.intro}</p>
		<p class="about">{person.about}</p>
	</section>

	<section class="awards wrap" aria-labelledby="a-awards">
		<h2 id="a-awards" class="label">{awardsLead}</h2>
		<ul>
			{#each awards as award (award.id)}
				<li>
					<span class="count">{award.count === 2 ? '2×' : ''}</span>
					<span class="name">{award.name}</span>
					{#if award.detail}<span class="detail">{award.detail}</span>{/if}
					<span class="work">
						{award.work}{#if award.year}&ensp;·&ensp;{award.year}{/if}
					</span>
				</li>
			{/each}
		</ul>
	</section>

	<section class="clients wrap" aria-labelledby="a-clients">
		<h2 id="a-clients" class="label">Clients</h2>
		<ul>
			{#each clients as client (client.slug)}
				<li><Logo slug={client.slug} name={client.name} scale={client.scale} /></li>
			{/each}
		</ul>
	</section>

	<section class="lanes wrap" aria-labelledby="a-lanes">
		<h2 id="a-lanes" class="label">Now</h2>
		<div class="grid">
			{#each lanes as lane (lane.id)}
				<article>
					<h3>{lane.name}</h3>
					<p class="role">
						{lane.role}{#if lane.since}&ensp;·&ensp;since {lane.since}{/if}
					</p>
					<p class="blurb">{lane.blurb}</p>
					<ul>
						{#each lane.links as link (link.href)}
							<li>
								<a href={link.href}>{link.label}</a>{#if link.note}<span class="note">
										{link.note}</span
									>{/if}
							</li>
						{/each}
					</ul>
				</article>
			{/each}
		</div>
	</section>

	<section class="creative wrap" aria-labelledby="a-creative">
		<h2 id="a-creative" class="label">{creativeTitle}</h2>
		<div class="cgrid" style:--n={creative.length}>
			{#each creative as work (work.slug)}
				<article>
					{#if work.image}<img src={work.image.src} alt={work.image.alt} loading="lazy" />{/if}
					<div>
						<h3>{work.name}</h3>
						<p class="role">{work.role}&ensp;·&ensp;{work.years}</p>
						<p class="status">{work.status}</p>
						{#if work.line}<p class="cline-s">{work.line}</p>{/if}
					</div>
				</article>
			{/each}
		</div>
	</section>

	<section class="work wrap" aria-labelledby="a-work">
		<h2 id="a-work" class="label">Selected work</h2>
		<ol>
			{#each featured as project (project.slug)}
				<li>
					<span class="pname">
						{#if project.href}<a href={project.href}>{project.name}</a>{:else}{project.name}{/if}
					</span>
					<span class="prole">{project.role}</span>
					<span class="proof">{project.proof ?? ''}</span>
				</li>
			{/each}
		</ol>
		<a class="more" href="/work">All work →</a>
	</section>

	<footer id="contact" class="contact wrap">
		<h2 class="label">Contact</h2>
		<p class="cline">{contact.line}</p>
		<p class="ways">
			<a href="mailto:{contact.email}">{contact.email}</a>
			<a class="book" href={contact.booking}>Book a call</a>
		</p>
		<p class="fine">{person.name} · {person.city}</p>
	</footer>
</div>

<style>
	.page {
		--ink: #121212;
		--muted: #6b6b6b;
		--rule: #e4e1da;
		background: #fbfaf7;
		color: var(--ink);
		min-height: 100vh;
	}
	.wrap {
		max-width: 1120px;
		margin: 0 auto;
		padding-inline: 24px;
	}
	.label {
		font-family: var(--font-mono);
		font-size: 0.72rem;
		font-weight: 500;
		letter-spacing: 0.12em;
		text-transform: uppercase;
		color: var(--muted);
		margin: 0 0 28px;
	}
	section,
	footer {
		padding-block: 72px;
		border-top: 1px solid var(--rule);
	}

	.top {
		display: flex;
		justify-content: space-between;
		align-items: baseline;
		padding-block: 28px;
		font-size: 0.95rem;
	}
	.mark {
		font-family: var(--font-display);
		font-weight: 600;
		font-size: 1.15rem;
		text-decoration: none;
	}
	.top nav {
		display: flex;
		gap: 24px;
	}
	.top nav a {
		text-decoration: none;
		color: var(--muted);
	}

	.hero {
		border-top: 0;
		padding-block: 56px 88px;
	}
	h1 {
		font-family: var(--font-display);
		font-weight: 400;
		font-size: clamp(2.4rem, 6vw, 4.6rem);
		line-height: 1.04;
		letter-spacing: -0.02em;
		max-width: 16ch;
		margin: 0 0 28px;
	}
	.intro {
		font-size: 1.15rem;
		line-height: 1.55;
		color: #3a3a3a;
		max-width: 38rem;
		margin: 0;
	}

	.about {
		margin: 16px 0 0;
		max-width: 38rem;
		color: var(--muted);
		line-height: 1.55;
	}
	.awards ul {
		list-style: none;
		margin: 0;
		padding: 0;
		display: grid;
		grid-template-columns: repeat(5, 1fr);
		border-left: 1px solid var(--rule);
	}
	.awards li {
		display: flex;
		flex-direction: column;
		gap: 6px;
		padding: 4px 20px 8px;
		border-right: 1px solid var(--rule);
	}
	.awards .count {
		font-family: var(--font-display);
		font-size: 1rem;
		color: var(--muted);
		min-height: 1.2em;
	}
	.awards .name {
		font-family: var(--font-display);
		font-weight: 500;
		font-size: 1.5rem;
		line-height: 1.1;
		letter-spacing: -0.01em;
	}
	.awards .detail {
		font-size: 0.85rem;
		color: #3a3a3a;
	}
	.awards .work {
		margin-top: auto;
		padding-top: 14px;
		font-family: var(--font-mono);
		font-size: 0.72rem;
		color: var(--muted);
	}

	.clients ul {
		list-style: none;
		margin: 0;
		padding: 0;
		display: flex;
		flex-wrap: wrap;
		justify-content: flex-start;
		gap: 0;
	}
	.clients li {
		--logo-h: 30px;
		--logo-max-w: 120px;
		flex: 0 0 calc(100% / 6);
		display: grid;
		place-items: center;
		height: 96px;
		padding: 12px;
	}

	.lanes .grid {
		display: grid;
		grid-template-columns: repeat(3, 1fr);
		gap: 48px;
	}
	.lanes h3 {
		font-family: var(--font-display);
		font-weight: 500;
		font-size: 1.6rem;
		letter-spacing: -0.01em;
		margin: 0 0 6px;
	}
	.lanes .role {
		font-family: var(--font-mono);
		font-size: 0.75rem;
		color: var(--muted);
		margin: 0 0 18px;
	}
	.lanes .blurb {
		line-height: 1.6;
		margin: 0 0 18px;
	}
	.lanes ul {
		list-style: none;
		padding: 0;
		margin: 0;
		display: grid;
		gap: 6px;
	}
	.lanes .note {
		color: var(--muted);
		font-size: 0.85rem;
	}
	.lanes .note::before {
		content: ' — ';
	}

	.cgrid {
		display: grid;
		grid-template-columns: repeat(min(var(--n), 3), 1fr);
		gap: 32px;
	}
	.cgrid article {
		display: grid;
		grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
		gap: 32px;
		align-items: center;
	}
	.cgrid img {
		width: 100%;
		aspect-ratio: 4 / 3;
		object-fit: cover;
		border-radius: 4px;
		display: block;
	}
	.cgrid h3 {
		font-family: var(--font-display);
		font-weight: 500;
		font-size: 2rem;
		letter-spacing: -0.015em;
		margin: 0 0 8px;
	}
	.cgrid .role {
		font-family: var(--font-mono);
		font-size: 0.75rem;
		color: var(--muted);
		margin: 0 0 12px;
	}
	.cgrid .status,
	.cgrid .cline-s {
		margin: 0;
		line-height: 1.6;
	}
	.work ol {
		list-style: none;
		margin: 0;
		padding: 0;
	}
	.work li {
		display: grid;
		grid-template-columns: 1.4fr 1fr 1fr;
		gap: 16px;
		align-items: baseline;
		padding: 20px 0;
		border-bottom: 1px solid var(--rule);
	}
	.pname {
		font-family: var(--font-display);
		font-size: 1.6rem;
		letter-spacing: -0.01em;
	}
	.pname a {
		text-decoration: none;
	}
	.pname a:hover {
		text-decoration: underline;
		text-underline-offset: 4px;
	}
	.prole {
		color: var(--muted);
	}
	.proof {
		font-family: var(--font-mono);
		font-size: 0.8rem;
		text-align: right;
	}
	.more {
		display: inline-block;
		margin-top: 28px;
		font-weight: 500;
	}

	.cline {
		font-family: var(--font-display);
		font-size: clamp(1.8rem, 4vw, 2.8rem);
		letter-spacing: -0.02em;
		margin: 0 0 24px;
	}
	.ways {
		display: flex;
		flex-wrap: wrap;
		gap: 16px 28px;
		align-items: center;
		font-size: 1.1rem;
		margin: 0 0 56px;
	}
	.book {
		background: var(--ink);
		color: #fbfaf7;
		text-decoration: none;
		padding: 12px 20px;
		border-radius: 999px;
		font-size: 0.95rem;
	}
	.fine {
		font-size: 0.8rem;
		color: var(--muted);
		margin: 0;
	}

	@media (max-width: 900px) {
		.awards ul {
			grid-template-columns: repeat(2, 1fr);
			border-left: 0;
			gap: 0;
		}
		.awards li {
			border-right: 0;
			border-top: 1px solid var(--rule);
			padding: 18px 12px 18px 0;
		}
		.clients li {
			flex-basis: calc(100% / 3);
		}
		.cgrid,
		.cgrid article {
			grid-template-columns: 1fr;
			gap: 20px;
		}
		.lanes .grid {
			grid-template-columns: 1fr;
			gap: 40px;
		}
	}
	@media (max-width: 560px) {
		section,
		footer {
			padding-block: 52px;
		}
		.wrap {
			padding-inline: 16px;
		}
		.clients li {
			--logo-h: 22px;
			--logo-max-w: 84px;
			height: 64px;
			padding: 8px;
		}
		.work li {
			grid-template-columns: 1fr auto;
			gap: 4px 12px;
		}
		.prole {
			grid-column: 1;
			grid-row: 2;
			font-size: 0.9rem;
		}
		.proof {
			grid-column: 2;
			grid-row: 1;
		}
		.pname {
			font-size: 1.35rem;
		}
	}
</style>
