import type { Card } from './types';

export const atny: Card = {
	slug: 'atny',
	name: 'A Theater Near You',
	kind: 'saga',
	typeLine: 'Legendary Saga — Feature film',
	stack: [],
	rarity: 'mythic',
	foil: true,
	since: 2009,
	role: 'Writer & director',
	// PLACEHOLDER — Tyler writes
	rules: 'A feature film seventeen years in the making. Written and directed by Tyler, produced through The Young Astronauts.',
	// PLACEHOLDER — Tyler writes
	flavor: '[flavor line — Tyler]',
	power: { value: '17', label: 'years' },
	toughness: { value: 'IV', label: 'chapters' },
	art: { src: '/cards/atny/art.png', alt: 'A Theater Near You' },
	links: [{ label: 'atnymovie.com', href: 'https://atnymovie.com' }],
	accent: '#1e7a33',
	number: '05/24',
	// PLACEHOLDER — Tyler writes the chapters
	chapters: ['I — The idea, 2009', 'II — The years of drafts', 'III — Script locked, 2026', 'IV — To be continued']
};
