<script lang="ts">
	import Logo from '#lib/Logo.svelte';
	import Meta from '#lib/Meta.svelte';
	import { linkAttrs } from '#lib/links';
	import {
		awards,
		awardsLead,
		clients,
		contact,
		creative,
		creativeTitle,
		featured,
		lanes,
		person,
		site
	} from '#lib/content';

	// One laurel branch: a curved stem with seven leaves (ellipses) along its outer side. The right one is its
	// mirror. The viewBox is fitted to the drawn ink so no leaf is clipped and the box edge is the ink edge,
	// which keeps the gap to the text exact.
	const LEAF_RX = 2.6;
	const LEAF_RY = 6.4;
	const STEM_WIDTH = 1.2;
	const STEM = { p0: [30, 60], p1: [8, 50], p2: [4, 22], p3: [18, 4] } as const;
	const leaves = Array.from({ length: 7 }, (_, i) => {
		const angle = Math.PI * (0.62 + (i / 6) * 0.7);
		return {
			x: 22 + Math.cos(angle) * 24,
			y: 34 - Math.sin(angle) * 24,
			rot: (angle * 180) / Math.PI + 70
		};
	});
	const laurelBox = (() => {
		let x0 = Infinity,
			y0 = Infinity,
			x1 = -Infinity,
			y1 = -Infinity;
		const grow = (x: number, y: number, hx: number, hy: number) => {
			x0 = Math.min(x0, x - hx);
			x1 = Math.max(x1, x + hx);
			y0 = Math.min(y0, y - hy);
			y1 = Math.max(y1, y + hy);
		};
		for (const leaf of leaves) {
			const t = (leaf.rot * Math.PI) / 180;
			const hx = Math.hypot(LEAF_RX * Math.cos(t), LEAF_RY * Math.sin(t));
			const hy = Math.hypot(LEAF_RX * Math.sin(t), LEAF_RY * Math.cos(t));
			grow(leaf.x, leaf.y, hx, hy);
		}
		const { p0, p1, p2, p3 } = STEM;
		for (let i = 0; i <= 200; i++) {
			const t = i / 200,
				u = 1 - t;
			const x =
				u * u * u * p0[0] + 3 * u * u * t * p1[0] + 3 * u * t * t * p2[0] + t * t * t * p3[0];
			const y =
				u * u * u * p0[1] + 3 * u * u * t * p1[1] + 3 * u * t * t * p2[1] + t * t * t * p3[1];
			grow(x, y, STEM_WIDTH / 2, STEM_WIDTH / 2);
		}
		return { x: x0, y: y0, w: x1 - x0, h: y1 - y0 };
	})();
	const viewBox = `${laurelBox.x} ${laurelBox.y} ${laurelBox.w} ${laurelBox.h}`;
	const stemPath = `M${STEM.p0} C ${STEM.p1}, ${STEM.p2}, ${STEM.p3}`;

	// Optical spacing. Every award ends in a short lowercase letter, which leaves an empty pocket above the
	// x-height next to the right laurel, so equal measured gaps look wider on the right. Each value pulls the
	// right laurel in by that much (em), measured per award so the two gaps read as equal.
	// Measured 2026-11-30 at 1440 and 390 wide (scanline-averaged gap, both widths averaged).
	const opticalPull: Record<string, number> = {
		clio: -0.022,
		vma: -0.008,
		streamy: 0.025
	};
</script>

<Meta title={site.name} description={site.description} path="/" />

<svelte:head>
	<meta name="theme-color" content="#0b0b0c" />
</svelte:head>

{#snippet laurel(flip: boolean)}
	<svg class="laurel" class:flip {viewBox} aria-hidden="true">
		<path d={stemPath} fill="none" stroke="currentColor" stroke-width={STEM_WIDTH} />
		{#each leaves as leaf, i (i)}
			<ellipse
				cx={leaf.x}
				cy={leaf.y}
				rx={LEAF_RX}
				ry={LEAF_RY}
				fill="currentColor"
				transform="rotate({leaf.rot} {leaf.x} {leaf.y})"
			/>
		{/each}
	</svg>
{/snippet}

<div class="page">
	<header class="top wrap">
		<a href="/" class="mark">{person.name}</a>
		<nav>
			<a href="/work">Work</a>
			<a href="#contact">Contact</a>
		</nav>
	</header>

	<section class="welcome wrap" aria-label="Welcome">
		{#if person.headshot}
			<picture>
				<source srcset="/headshot/{person.headshot.variant}.avif" type="image/avif" />
				<img
					class="headshot"
					src="/headshot/{person.headshot.variant}.webp"
					alt={person.headshot.alt}
					width="168"
					height="168"
					fetchpriority="high"
				/>
			</picture>
		{:else}
			<div class="headshot empty" aria-hidden="true"><span>Headshot</span></div>
		{/if}
		<p>{person.welcome}</p>
	</section>

	<section class="awards wrap" aria-labelledby="b-awards">
		<p id="b-awards" class="kicker">{awardsLead}</p>
		<ol>
			{#each awards as award (award.id)}
				<li>
					<span class="wreath" style:--pull="{opticalPull[award.id] ?? 0}em">
						{@render laurel(false)}
						<span class="big">
							{#if award.count > 1}<span class="times">{award.count}×</span>{/if}{award.name}
						</span>
						{@render laurel(true)}
					</span>
					<span class="meta">
						{#if award.detail}<span>{award.detail}</span>{/if}
						<span class="for"
							>{award.work}{#if award.year}&ensp;{award.year}{/if}</span
						>
					</span>
				</li>
			{/each}
		</ol>
	</section>

	<section class="intro wrap">
		<h1>{person.headline}</h1>
		<p>{person.intro}</p>
	</section>

	<section id="clients" class="clients" aria-label="Clients">
		<ul class="wrap">
			{#each clients as client (client.slug)}
				<li><Logo slug={client.slug} name={client.name} scale={client.scale} tone="light" /></li>
			{/each}
		</ul>
	</section>

	<section class="lanes wrap" aria-label="What I do now">
		{#each lanes as lane, i (lane.id)}
			<article>
				<span class="num">0{i + 1}</span>
				<div class="head">
					<h2>
						{#if lane.href}<a href={lane.href} {...linkAttrs(lane.href)}>{lane.name}</a
							>{:else}{lane.name}{/if}
					</h2>
					<p class="role">
						{lane.role}{#if lane.since}&ensp;/&ensp;since {lane.since}{/if}
					</p>
				</div>
				<div class="body">
					<p>{lane.blurb}</p>
					<p class="links">
						{#each lane.links as link (link.href)}
							<a href={link.href} {...linkAttrs(link.href)}>{link.label}</a>
						{/each}
					</p>
				</div>
			</article>
		{/each}
	</section>

	<section class="work wrap" aria-labelledby="b-work">
		<h2 id="b-work" class="kicker">Selected work</h2>
		<div class="tiles">
			{#each featured as project (project.slug)}
				<a class="tile" href={project.href ?? '/work'} {...linkAttrs(project.href)}>
					<span class="pname">{project.name}</span>
					<span class="prole">{project.role}</span>
				</a>
			{/each}
		</div>
		<a class="more" href="/work">See more work →</a>
	</section>

	<section class="creative wrap" aria-labelledby="b-creative">
		<h2 id="b-creative" class="kicker">{creativeTitle}</h2>
		{#each creative as work (work.slug)}
			<article>
				<div class="head">
					<p class="proof">{work.kind}</p>
					<h3>
						{#if work.href}<a href={work.href} {...linkAttrs(work.href)}>{work.name}</a
							>{:else}{work.name}{/if}
					</h3>
				</div>
				<div class="body">
					<p class="prole">{work.role}</p>
					{#if work.line}<p class="cline-s">{work.line}</p>{/if}
					{#if work.href}<a class="visit" href={work.href} {...linkAttrs(work.href)}
							>{work.href.replace(/^https:\/\/(www\.)?/, '')} →</a
						>{/if}
				</div>
			</article>
		{/each}
	</section>

	<footer id="contact" class="contact wrap">
		<p class="kicker">{contact.line}</p>
		<a class="email" href="mailto:{contact.email}">{contact.email}</a>
		<a class="book" href={contact.booking} {...linkAttrs(contact.booking)}>Book 30 minutes →</a>
	</footer>
</div>

<style>
	.page {
		--ink: #f3f1ec;
		--muted: #8b8a86;
		--rule: #26262a;
		--gold: #d8c08a;
		--tbc: #f59e0b;
		background: #0b0b0c;
		color: var(--ink);
		min-height: 100vh;
	}
	.wrap {
		max-width: 1200px;
		margin: 0 auto;
		padding-inline: 32px;
	}
	.kicker {
		font-family: var(--font-mono);
		font-size: 0.75rem;
		letter-spacing: 0.14em;
		text-transform: uppercase;
		color: var(--muted);
		font-weight: 400;
		margin: 0 0 32px;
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

	.welcome {
		display: grid;
		grid-template-columns: auto 1fr;
		gap: 40px;
		align-items: center;
		padding-block: 48px 8px;
	}
	.headshot {
		width: 168px;
		height: 168px;
		border-radius: 50%;
		object-fit: cover;
		display: block;
	}
	.headshot.empty {
		display: grid;
		place-items: center;
		border: 1px dashed #4a4a50;
		background: #141416;
	}
	.headshot.empty span {
		font-family: var(--font-mono);
		font-size: 0.7rem;
		letter-spacing: 0.14em;
		text-transform: uppercase;
		color: var(--muted);
	}
	.welcome p {
		font-family: var(--font-display);
		font-weight: 300;
		font-size: clamp(1.15rem, 1.9vw, 1.6rem);
		line-height: 1.38;
		letter-spacing: -0.01em;
		max-width: 42ch;
		margin: 0;
		text-wrap: pretty;
	}
	.awards {
		padding-block: 64px 96px;
	}
	.awards ol {
		list-style: none;
		margin: 0;
		padding: 0;
	}
	.awards li {
		display: flex;
		justify-content: space-between;
		align-items: center;
		gap: 24px;
		padding: 14px 0;
		border-top: 1px solid var(--rule);
	}
	.awards li:last-child {
		border-bottom: 1px solid var(--rule);
	}
	/* Laurels and gaps are in em so they scale with the award type. --gap is ink to ink. */
	.wreath {
		--gap: 0.09em;
		display: inline-flex;
		align-items: center;
		min-width: 0;
		font-family: var(--font-display);
		font-weight: 300;
		font-size: clamp(1.9rem, 6.4vw, 5.2rem);
	}
	.laurel {
		height: 0.74em;
		width: auto;
		color: var(--gold);
		flex: none;
		margin-right: var(--gap);
	}
	.laurel.flip {
		transform: scaleX(-1);
		margin-right: 0;
		margin-left: calc(var(--gap) - var(--pull, 0em));
	}
	.big {
		font-size: 1em;
		line-height: 1;
		letter-spacing: -0.03em;
	}
	.times {
		color: var(--gold);
		margin-right: 0.12em;
	}
	.meta {
		display: flex;
		flex-direction: column;
		align-items: flex-end;
		text-align: right;
		gap: 4px;
		font-size: 0.9rem;
		color: #c9c7c1;
		flex: none;
		max-width: 400px;
	}
	/* Each award's detail stays on one line on desktop; phones wrap it under the title. */
	@media (min-width: 561px) {
		.meta span {
			white-space: nowrap;
		}
	}
	.meta .for {
		font-family: var(--font-mono);
		font-size: 0.75rem;
		color: var(--muted);
	}

	.intro {
		padding-block: 0 96px;
		display: grid;
		grid-template-columns: 1.2fr 1fr;
		gap: 48px;
		align-items: end;
	}
	.intro h1 {
		font-family: var(--font-display);
		font-weight: 400;
		font-size: clamp(2rem, 4vw, 3.2rem);
		line-height: 1.08;
		letter-spacing: -0.02em;
		margin: 0;
	}
	.intro p {
		color: #c9c7c1;
		line-height: 1.6;
		font-size: 1.05rem;
		margin: 0;
	}

	.clients {
		border-block: 1px solid var(--rule);
		padding-block: 44px;
	}
	/* Three rows of five on desktop, in Tyler's order; five rows of three on phones. */
	.clients ul {
		list-style: none;
		margin-block: 0;
		display: grid;
		grid-template-columns: repeat(5, 1fr);
		align-items: center;
		justify-items: center;
		gap: 40px 32px;
	}
	.clients li {
		--logo-h: 30px;
		--logo-max-w: 130px;
		opacity: 0.92;
	}

	.lanes {
		padding-block: 96px;
	}
	.lanes article {
		display: grid;
		grid-template-columns: 80px 1fr 1fr;
		gap: 24px;
		padding: 36px 0;
		border-top: 1px solid var(--rule);
	}
	.lanes article:first-child {
		border-top: 0;
		padding-top: 0;
	}
	.num {
		font-family: var(--font-mono);
		color: var(--gold);
		font-size: 0.9rem;
		padding-top: 10px;
	}
	.lanes h2 a {
		text-decoration: none;
	}
	.lanes h2 {
		font-family: var(--font-display);
		font-weight: 400;
		font-size: clamp(1.8rem, 3.4vw, 2.8rem);
		letter-spacing: -0.02em;
		line-height: 1.05;
		margin: 0 0 10px;
	}
	.lanes .role {
		font-family: var(--font-mono);
		font-size: 0.75rem;
		color: var(--gold);
		margin: 0;
	}
	.lanes .body p {
		margin: 0 0 16px;
		line-height: 1.6;
		color: #c9c7c1;
	}
	.lanes .links {
		display: flex;
		flex-wrap: wrap;
		gap: 8px 20px;
	}
	.lanes .links a {
		color: var(--ink);
		text-underline-offset: 4px;
		text-decoration-color: var(--gold);
	}

	/* The contact section below brings its own divider and top padding, so this section ends tight. */
	.creative {
		padding-block: 0 8px;
	}
	.creative article {
		display: grid;
		grid-template-columns: 1fr 1fr;
		gap: 24px 48px;
		align-items: end;
		padding: 36px 0;
		border-top: 1px solid var(--rule);
	}
	.creative h3 {
		font-family: var(--font-display);
		font-weight: 300;
		font-size: clamp(2.2rem, 5.6vw, 4.4rem);
		letter-spacing: -0.03em;
		line-height: 1;
		margin: 12px 0 0;
	}
	.creative h3 a {
		text-decoration: none;
	}
	.creative .body p {
		margin: 0 0 12px;
	}
	.creative .cline-s {
		color: #c9c7c1;
		line-height: 1.6;
	}
	.creative .visit {
		color: var(--gold);
	}
	.work {
		padding-block: 0 96px;
	}
	.tiles {
		display: grid;
		grid-template-columns: repeat(3, 1fr);
		gap: 16px;
	}
	.tile {
		display: flex;
		flex-direction: column;
		gap: 4px;
		padding: 22px 24px;
		background: #141416;
		border: 1px solid var(--rule);
		border-radius: 6px;
		text-decoration: none;
		transition: border-color 0.2s;
	}
	.tile:hover {
		border-color: var(--gold);
	}
	.proof {
		font-family: var(--font-mono);
		font-size: 0.75rem;
		color: var(--gold);
	}
	.pname {
		font-family: var(--font-display);
		font-size: 1.6rem;
		letter-spacing: -0.01em;
	}
	.prole {
		color: var(--muted);
		font-size: 0.9rem;
	}
	.more {
		display: inline-block;
		margin-top: 28px;
		color: var(--ink);
	}

	.contact {
		padding-block: 96px 120px;
		border-top: 1px solid var(--rule);
		display: flex;
		flex-direction: column;
		align-items: flex-start;
		gap: 20px;
	}
	.contact .kicker {
		margin: 0;
	}
	.email {
		font-family: var(--font-display);
		font-weight: 300;
		font-size: clamp(2rem, 7vw, 5rem);
		letter-spacing: -0.03em;
		text-decoration: none;
		word-break: break-all;
	}
	.book {
		color: var(--gold);
		font-size: 1.1rem;
	}

	@media (max-width: 900px) {
		.intro {
			grid-template-columns: 1fr;
			gap: 20px;
		}
		.lanes article {
			grid-template-columns: 1fr;
			gap: 12px;
		}
		.creative article {
			grid-template-columns: 1fr;
			gap: 16px;
		}
	}
	@media (max-width: 560px) {
		.wrap {
			padding-inline: 16px;
		}
		.welcome {
			grid-template-columns: 1fr;
			gap: 24px;
			padding-top: 24px;
		}
		.headshot {
			width: 112px;
			height: 112px;
		}
		.welcome p {
			font-size: 1.125rem;
			line-height: 1.42;
		}
		.awards li {
			flex-direction: column;
			align-items: flex-start;
			gap: 8px;
		}
		.meta {
			align-items: flex-start;
			text-align: left;
			max-width: none;
			padding-left: 30px;
		}
		.clients ul {
			grid-template-columns: repeat(3, 1fr);
			gap: 32px 20px;
		}
		.clients li {
			--logo-h: 22px;
			--logo-max-w: 92px;
		}
		.tiles {
			grid-template-columns: 1fr;
		}
		/* Phones: about half the desktop rhythm between sections, so it breathes without long gaps. */
		.kicker {
			margin-bottom: 20px;
		}
		.awards {
			padding-block: 32px 48px;
		}
		.intro {
			padding-bottom: 48px;
		}
		.clients {
			padding-block: 28px;
		}
		.lanes {
			padding-block: 32px 48px;
		}
		.lanes article {
			padding: 24px 0;
		}
		.work {
			padding-bottom: 48px;
		}
		.creative article {
			padding: 24px 0;
		}
		.contact {
			padding-block: 48px 64px;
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
	.page a.visit[href]:hover,
	.page a.book[href]:hover {
		color: var(--ink);
	}
</style>
