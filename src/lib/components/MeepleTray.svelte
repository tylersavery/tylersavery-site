<script lang="ts">
	interface Props {
		found?: number;
		total?: number;
	}
	let { found = 0, total = 7 }: Props = $props();
</script>

<!-- Static for now; the hunt itself lands in phase 5. -->
<div class="tray" aria-label="Meeples found: {found} of {total}">
	<span class="count">{found} / {total}</span>
	<span class="slots">
		{#each Array.from({ length: total }) as _, i (i)}
			<svg class="meeple" class:found={i < found} viewBox="0 0 100 100" aria-hidden="true">
				<path
					d="M50 6c8 0 14 6 14 14 0 6-3 10-7 13l23 7c10 3 12 12 6 18l-18 4 8 30H58L50 72l-8 20H24l8-30-18-4c-6-6-4-15 6-18l23-7c-4-3-7-7-7-13 0-8 6-14 14-14Z"
				/>
			</svg>
		{/each}
	</span>
</div>

<style>
	.tray {
		display: inline-flex;
		align-items: center;
		gap: 12px;
		padding: 8px 12px;
		border-radius: 10px;
		background: rgba(0, 0, 0, 0.28);
		box-shadow:
			inset 0 1px 0 rgba(255, 255, 255, 0.05),
			inset 0 0 0 1px rgba(0, 0, 0, 0.35);
	}
	.count {
		font-family: var(--font-mono);
		font-size: 0.7rem;
		letter-spacing: 0.12em;
		color: var(--cream-45);
	}
	.slots {
		display: inline-flex;
		gap: 6px;
	}
	.meeple {
		width: 18px;
		height: 18px;
		fill: transparent;
		stroke: var(--cream-45);
		stroke-width: 4;
		stroke-linejoin: round;
	}
	.meeple.found {
		fill: var(--gold);
		stroke: var(--gold);
	}
</style>
