import type { Card } from './types';

export const butterfly: Card = {
	slug: 'butterfly',
	name: 'Butterfly',
	kind: 'company',
	typeLine: 'Rare Company — Self-custodial payments',
	stack: ['python', 'javascript'],
	rarity: 'rare',
	foil: true,
	since: 2025,
	role: 'Co-founder',
	// PLACEHOLDER — Tyler writes
	rules: 'Self-custodial, multi-chain payment links: VFX, vBTC, USDC on Base, USDT on Polygon.',
	// PLACEHOLDER — Tyler writes
	flavor: '[flavor line — Tyler]',
	// PLACEHOLDER labels — Tyler picks the proofs
	power: { value: '4', label: 'chains' },
	toughness: { value: '1', label: 'year' },
	art: { src: '/cards/butterfly/art.png', alt: 'Butterfly' },
	links: [{ label: 'befree.io', href: 'https://befree.io' }],
	accent: '#b35f0e',
	number: '06/24'
};
