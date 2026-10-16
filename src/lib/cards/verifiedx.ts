import type { Card } from './types';

export const verifiedx: Card = {
	slug: 'verifiedx',
	name: 'VerifiedX',
	kind: 'company',
	typeLine: 'Legendary Company — Layer 1 · Bitcoin sidechain',
	stack: ['dart', 'python', 'javascript'],
	rarity: 'mythic',
	foil: true,
	since: 2022,
	role: 'Co-founder',
	// PLACEHOLDER — Tyler writes
	rules:
		'Built the wallets, the Spyglass explorer and the data API that the rest of the network talks to. Runs the validator fleet.',
	// PLACEHOLDER — Tyler writes
	flavor: 'Everything’s tapped.',
	power: { value: '162', label: 'validators' },
	toughness: { value: '4', label: 'years' },
	art: { src: '/cards/verifiedx/vfx.jpg', alt: 'VerifiedX' },
	links: [{ label: 'verifiedx.io', href: 'https://verifiedx.io' }],
	accent: '#1b3a6b',
	number: '02/24'
};
