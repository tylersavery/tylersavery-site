import type { Card } from './types';

export const hdreye: Card = {
	slug: 'hdreye',
	name: 'HDReye',
	kind: 'company',
	typeLine: 'Legendary Company — 360° HDRI capture',
	stack: ['python', 'swift'],
	rarity: 'mythic',
	foil: true,
	since: 2021,
	role: 'Co-founder, backend',
	// PLACEHOLDER — Tyler writes (stand-in from the old site's excerpt)
	rules:
		'The first iOS app for capturing custom 360° HDRIs with an iPhone, for realistic lighting and compositing in VFX workflows.',
	// PLACEHOLDER — Tyler writes
	flavor: '[flavor line — Tyler]',
	power: { value: '176K', label: 'signups' },
	toughness: { value: '5', label: 'years' },
	art: { src: '/cards/hdreye/art.webp', alt: 'HDReye', fit: 'contain', bg: '#8ec6f5' },
	links: [{ label: 'hdreye.app', href: 'https://hdreye.app' }],
	accent: '#2f6fa8',
	number: '04/24'
};
