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
	<meta name="theme-color" content="#ffffff" />
</svelte:head>

<main class="page">
	<header>
		<h1>{person.name}</h1>
		<p class="lede">{person.headline}</p>
		<p class="about">{person.about}</p>
	</header>

	<section aria-labelledby="c-awards">
		<h2 id="c-awards">{awardsLead}</h2>
		<ul class="awards">
			{#each awards as award (award.id)}
				<li>
					<strong>{award.count > 1 ? `${award.count}× ` : ''}{award.name}</strong
					>{#if award.detail}, {award.detail}{/if}
					<span class="dim"
						>— {award.work}{#if award.year}, {award.year}{/if}</span
					>
				</li>
			{/each}
		</ul>
	</section>

	<section aria-labelledby="c-clients">
		<h2 id="c-clients">For</h2>
		<ul class="logos">
			{#each clients as client (client.slug)}
				<li><Logo slug={client.slug} name={client.name} scale={client.scale} /></li>
			{/each}
		</ul>
	</section>

	<section aria-labelledby="c-now">
		<h2 id="c-now">Now</h2>
		<dl class="lanes">
			{#each lanes as lane (lane.id)}
				<dt><a href={lane.href}>{lane.name}</a> <span class="dim">· {lane.role}</span></dt>
				<dd>
					{lane.blurb}
					{#if lane.links.length > 1}
						<span class="sub">
							{#each lane.links as link, i (link.href)}
								<a href={link.href}>{link.label}</a>{link.note ? ' ' : ''}{#if link.note}<span
										class="dim">({link.note})</span
									>{/if}{i < lane.links.length - 1 ? ' · ' : ''}
							{/each}
						</span>
					{/if}
				</dd>
			{/each}
		</dl>
	</section>

	<section aria-labelledby="c-creative">
		<h2 id="c-creative">{creativeTitle}</h2>
		<dl class="lanes">
			{#each creative as work (work.slug)}
				<dt>{work.name} <span class="dim">· {work.role}, {work.years}</span></dt>
				<dd>{work.status}{work.line ? `. ${work.line}` : ''}</dd>
			{/each}
		</dl>
	</section>

	<section aria-labelledby="c-work">
		<h2 id="c-work">Selected work</h2>
		<ul class="work">
			{#each featured as project (project.slug)}
				<li>
					{#if project.href}<a href={project.href}>{project.name}</a>{:else}{project.name}{/if}
					<span class="dim">· {project.role}{project.proof ? ` · ${project.proof}` : ''}</span>
				</li>
			{/each}
		</ul>
		<p><a href="/work">Everything else →</a></p>
	</section>

	<section id="contact" aria-labelledby="c-contact">
		<h2 id="c-contact">Contact</h2>
		<p>
			{contact.line}
			<a href="mailto:{contact.email}">{contact.email}</a>, or
			<a href={contact.booking}>book a time</a>.
		</p>
	</section>
</main>

<style>
	:global(body:has(.page)) {
		background: #fff;
	}
	.page {
		--ink: #111;
		--dim: #767676;
		max-width: 36rem;
		margin: 0 auto;
		padding: 88px 20px 120px;
		color: var(--ink);
		font-size: 1.0625rem;
		line-height: 1.65;
	}
	h1 {
		font-family: var(--font-display);
		font-weight: 500;
		font-size: 1.6rem;
		letter-spacing: -0.01em;
		margin: 0 0 8px;
	}
	.lede {
		font-family: var(--font-display);
		font-size: 1.35rem;
		line-height: 1.4;
		color: #333;
		margin: 0;
	}
	.about {
		margin: 14px 0 0;
		color: var(--dim);
	}
	section {
		margin-top: 56px;
	}
	h2 {
		font-family: var(--font-mono);
		font-size: 0.75rem;
		font-weight: 500;
		letter-spacing: 0.1em;
		text-transform: uppercase;
		color: var(--dim);
		margin: 0 0 14px;
	}
	ul {
		list-style: none;
		margin: 0;
		padding: 0;
	}
	.awards li {
		padding-left: 1.1em;
		text-indent: -1.1em;
		margin-bottom: 4px;
	}
	.awards li::before {
		content: '✦';
		display: inline-block;
		width: 1.1em;
		text-indent: 0;
		font-size: 0.7em;
		color: var(--dim);
	}
	strong {
		font-weight: 600;
	}
	.dim {
		color: var(--dim);
	}
	.logos {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		gap: 18px 26px;
		padding-top: 6px;
	}
	.logos li {
		--logo-h: 18px;
		--logo-max-w: 88px;
	}
	.lanes {
		margin: 0;
	}
	.lanes dt {
		font-weight: 600;
	}
	.lanes dt .dim {
		font-weight: 400;
	}
	.lanes dd {
		margin: 2px 0 20px;
	}
	.sub {
		display: block;
		margin-top: 4px;
		font-size: 0.95rem;
	}
	.work li {
		margin-bottom: 4px;
	}
	a {
		text-underline-offset: 3px;
		text-decoration-thickness: 1px;
	}
	a:hover {
		text-decoration-thickness: 2px;
	}
	@media (max-width: 560px) {
		.page {
			padding: 56px 16px 88px;
			font-size: 1rem;
		}
	}
</style>
