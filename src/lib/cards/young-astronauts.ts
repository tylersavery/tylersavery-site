import type { Card } from './types';

export const youngAstronauts: Card = {
	slug: 'young-astronauts',
	name: 'The Young Astronauts',
	kind: 'company',
	typeLine: 'Legendary Company — Creative & technology studio',
	stack: ['python', 'javascript', 'dart'],
	rarity: 'mythic',
	foil: true,
	since: 2008,
	role: 'Co-founder, President & CTO',
	// PLACEHOLDER — Tyler writes (stand-in assembled from his old bio)
	rules:
		'Co-founded in 2008. Leads creative and technical direction: product strategy, front-end architecture, UI/UX and creative development.',
	// PLACEHOLDER — Tyler writes
	flavor: '[flavor line — Tyler]',
	power: { value: '18', label: 'years' },
	toughness: { value: '2', label: 'Gold Clios' },
	art: { src: '/cards/young-astronauts/art.jpg', alt: 'The Young Astronauts', position: '50% 60%' },
	links: [{ label: 'theyoungastronauts.com', href: 'https://theyoungastronauts.com' }],
	accent: '#1d4f4b',
	number: '01/24'
};
