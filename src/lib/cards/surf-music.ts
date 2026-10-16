import type { Card } from './types';

export const surfMusic: Card = {
	slug: 'surf-music',
	name: 'SURF Music',
	kind: 'company',
	typeLine: 'Rare Company — Music rights marketplace',
	stack: ['python', 'dart', 'javascript'],
	rarity: 'rare',
	foil: true,
	since: 2022,
	role: 'CTO',
	// PLACEHOLDER — Tyler writes (stand-in from the old site's project page)
	rules:
		'Architected and built the platform from the ground up: rights management, deal workflows, secure asset delivery, the web app.',
	// PLACEHOLDER — Tyler writes (SURF's own tagline as a stand-in)
	flavor: 'Bringing power back to music makers.',
	power: { value: '5', label: 'years' },
	// PLACEHOLDER label — Tyler picks the second proof
	toughness: { value: '1', label: 'platform' },
	art: { src: '/cards/surf-music/art.webp', alt: 'SURF Music', fit: 'contain', bg: '#0b1a1b' },
	links: [{ label: 'discover.surf', href: 'https://discover.surf' }],
	accent: '#176e6a',
	number: '03/24'
};
