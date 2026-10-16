<!-- A sealed booster pack, CSS only. The real tear-open lives on /pack (phase 4). -->
<a class="pack" href="/pack" aria-label="Open the booster pack: client work">
	<span class="wrapper">
		<span class="crimp top"></span>
		<span class="face">
			<span class="eyebrow">Booster</span>
			<span class="title">Client<br />work</span>
			<span class="count">9 cards · 1 rare</span>
		</span>
		<span class="crimp bottom"></span>
		<span class="shine"></span>
	</span>
	<span class="cta">Open the pack →</span>
</a>

<style>
	.pack {
		display: inline-flex;
		flex-direction: column;
		align-items: center;
		gap: 18px;
		color: var(--cream);
		text-decoration: none;
	}
	.wrapper {
		--w: 210px;
		position: relative;
		display: block;
		width: var(--w);
		height: calc(var(--w) * 1.5);
		transform: rotate(-3deg);
		transition: transform 300ms cubic-bezier(0.2, 0.8, 0.2, 1);
		filter: drop-shadow(0 18px 24px rgba(0, 0, 0, 0.55));
	}
	.pack:hover .wrapper,
	.pack:focus-visible .wrapper {
		transform: rotate(-1deg) translateY(-6px) scale(1.02);
	}
	.face {
		position: absolute;
		inset: 14px 0;
		display: flex;
		flex-direction: column;
		align-items: center;
		justify-content: center;
		gap: 10px;
		border-radius: 4px;
		background:
			radial-gradient(ellipse 80% 50% at 50% 20%, rgba(255, 255, 255, 0.14), transparent 70%),
			linear-gradient(160deg, #3a2f5c 0%, #1b1530 45%, #2b1f4a 100%);
		box-shadow:
			inset 0 0 0 1px rgba(255, 255, 255, 0.12),
			inset 0 0 40px rgba(0, 0, 0, 0.5);
		text-align: center;
	}
	.crimp {
		position: absolute;
		left: 0;
		right: 0;
		height: 14px;
		background: #221a3a;
		--teeth: repeating-linear-gradient(90deg, transparent 0 6px, rgba(0, 0, 0, 0.35) 6px 12px);
		background-image: var(--teeth);
	}
	.crimp.top {
		top: 0;
		clip-path: polygon(0 100%, 4% 0, 8% 100%, 12% 0, 16% 100%, 20% 0, 24% 100%, 28% 0, 32% 100%, 36% 0, 40% 100%, 44% 0, 48% 100%, 52% 0, 56% 100%, 60% 0, 64% 100%, 68% 0, 72% 100%, 76% 0, 80% 100%, 84% 0, 88% 100%, 92% 0, 96% 100%, 100% 0, 100% 100%);
	}
	.crimp.bottom {
		bottom: 0;
		clip-path: polygon(0 0, 4% 100%, 8% 0, 12% 100%, 16% 0, 20% 100%, 24% 0, 28% 100%, 32% 0, 36% 100%, 40% 0, 44% 100%, 48% 0, 52% 100%, 56% 0, 60% 100%, 64% 0, 68% 100%, 72% 0, 76% 100%, 80% 0, 84% 100%, 88% 0, 92% 100%, 96% 0, 100% 100%, 100% 0);
	}
	.shine {
		position: absolute;
		inset: 14px 0;
		border-radius: 4px;
		background: linear-gradient(
			115deg,
			transparent 30%,
			rgba(255, 255, 255, 0.14) 45%,
			rgba(255, 255, 255, 0.02) 52%,
			transparent 70%
		);
		pointer-events: none;
	}
	.eyebrow,
	.count {
		font-family: var(--font-mono);
		font-size: 0.66rem;
		letter-spacing: 0.18em;
		text-transform: uppercase;
		color: rgba(234, 217, 191, 0.6);
	}
	.title {
		font-family: var(--font-display);
		font-size: 2rem;
		font-weight: 600;
		line-height: 1;
		letter-spacing: -0.01em;
		color: #f1e4cc;
		text-shadow: 0 2px 10px rgba(0, 0, 0, 0.6);
	}
	.cta {
		font-family: var(--font-mono);
		font-size: 0.72rem;
		letter-spacing: 0.12em;
		text-transform: uppercase;
		color: var(--cream-70);
	}
	.pack:hover .cta,
	.pack:focus-visible .cta {
		color: var(--gold);
	}
</style>
