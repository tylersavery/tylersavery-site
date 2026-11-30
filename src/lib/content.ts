// Everything the site says lives here. Tyler writes every line of copy: anything marked
// `// PLACEHOLDER — Tyler writes` is a stand-in until his line lands.
// Status on facts: 'cleared' = Tyler OK'd it publicly; 'confirm' = sourced but Tyler hasn't
// confirmed the wording; 'open' = a slot only, nothing to show until he answers.

export type FactStatus = 'cleared' | 'confirm' | 'open';

export type Award = {
	id: string;
	count: number;
	name: string;
	detail?: string;
	work?: string;
	year?: number;
	status: FactStatus;
	/** Internal note on what is still unknown. Rendered only as a TBC marker, never as copy. */
	question?: string;
};

/** `scale` evens out optical weight: a heavy block wordmark sits smaller than a light script. */
export type Client = { slug: string; name: string; scale?: number };

export type LaneLink = { label: string; href: string; note?: string };

export type Lane = {
	id: string;
	name: string;
	role: string;
	since?: number;
	blurb: string;
	/** The lane's primary site; its title links there. */
	href?: string;
	logo?: string;
	links: LaneLink[];
};

export type Project = {
	slug: string;
	name: string;
	role: string;
	line: string;
	href?: string;
};

// Canonical address and share-card details (the apex redirects to www).
export const site = {
	url: 'https://www.tylersavery.com',
	name: 'Tyler Savery',
	// From Tyler's approved intro.
	description:
		'Creative technologist and founder in Toronto who builds intuitive systems and interactive experiences.',
	workDescription: 'Companies, clients and things built along the way.',
	imageAlt:
		'Tyler Savery, creative technologist and founder in Toronto. 2× Gold Clio, Cannes Lion, MTV VMA, Streamy, Fast Company.'
};

export const person = {
	name: 'Tyler Savery',
	// PLACEHOLDER — Tyler writes
	headline: 'I build the technology behind work people remember.',
	// PLACEHOLDER — Tyler writes
	intro:
		'Co-founder of The Young Astronauts and VerifiedX. Eighteen years shipping campaigns, platforms and products for artists, brands and founders.',
	city: 'Toronto',
	// Tyler's words, approved 2026-11-30.
	welcome:
		"Hi, I'm Tyler, and thanks for stopping by. I'm a creative technologist and founder in Toronto who builds intuitive systems and interactive experiences. I've worked with some of the biggest brands in the world and some of the most interesting startups. I'm looking forward to working with you!",
	// Tyler's photo, rendered by scripts/headshot.py from assets/headshot-original.jpg into static/headshot/.
	// Variants: 'grey-contrast' (default), 'grey', 'colour'. Switching is this one word.
	headshot: { variant: 'grey-contrast', alt: 'Tyler Savery' } as {
		variant: 'grey-contrast' | 'grey' | 'colour';
		alt: string;
	} | null
};

// "Work I've led": Tyler co-founded YA, so the agency's awards are his work.
// PLACEHOLDER — Tyler writes the framing line.
export const awardsLead = "Work I've led has won";

export const awards: Award[] = [
	{
		id: 'clio',
		count: 2,
		name: 'Gold Clio',
		detail: 'Clio Awards',
		work: 'The Young Astronauts',
		status: 'cleared'
	},
	{
		id: 'cannes',
		count: 1,
		name: 'Cannes Lion',
		detail: 'Bronze, Entertainment Lions for Music',
		work: "Drake's Views",
		year: 2017,
		status: 'cleared'
	},
	{
		id: 'vma',
		count: 1,
		name: 'MTV VMA',
		detail: 'Best Pop Video',
		// A YA music video; credited on theyoungastronauts.com/projects/ariana-grande. Year unconfirmed, so none shown.
		work: 'Ariana Grande, “Problem”',
		status: 'cleared'
	},
	{
		id: 'streamy',
		count: 1,
		name: 'Streamy',
		detail: 'Best Documentary',
		work: 'The Young Astronauts',
		status: 'cleared'
	},
	{
		id: 'fast-company',
		count: 1,
		name: 'Fast Company',
		detail: 'Most Innovative Companies, Small and Mighty',
		// Sources: discover.surf featured press; radiofacts.com/surf-music-fast-companys-top-innovator.
		// SURF was also a SXSW 2023 Innovation Awards finalist (a finalist, not a win); not shown.
		work: 'SURF Music',
		year: 2024,
		status: 'cleared'
	}
];

// Tyler's list and order (2026-11-30): household brands, then media, then labels; three rows of five on desktop.
// Logos live in static/logos/<slug>.svg, one colour; see static/logos/SOURCES.md.
// Universal is the Universal Music Group mark and Warner is Warner Music Group (the labels row).
export const clients: Client[] = [
	{ slug: 'apple', name: 'Apple', scale: 1.05 },
	{ slug: 'nike', name: 'Nike', scale: 0.8 },
	{ slug: 'amazon', name: 'Amazon', scale: 1.0 },
	{ slug: 'samsung', name: 'Samsung', scale: 0.75 },
	{ slug: 'pepsi', name: 'Pepsi', scale: 1.2 },
	{ slug: 'mcdonalds', name: "McDonald's", scale: 1.0 },
	{ slug: 'red-bull', name: 'Red Bull', scale: 0.85 },
	{ slug: 'nba', name: 'NBA', scale: 0.8 },
	{ slug: 'live-nation', name: 'Live Nation', scale: 0.9 },
	{ slug: 'viacom', name: 'Viacom', scale: 0.75 },
	{ slug: 'universal', name: 'Universal Music Group', scale: 1.35 },
	{ slug: 'warner', name: 'Warner Music Group', scale: 1.0 },
	{ slug: 'atlantic-records', name: 'Atlantic Records', scale: 1.3 },
	{ slug: 'emi', name: 'EMI', scale: 0.75 },
	{ slug: 'sandals', name: 'Sandals Resorts', scale: 1.15 }
];

export const lanes: Lane[] = [
	{
		id: 'ya',
		name: 'The Young Astronauts',
		role: 'Co-founder, President & CTO',
		since: 2008,
		// PLACEHOLDER — Tyler writes
		blurb:
			'A creative and technology studio in Toronto and Los Angeles. Campaigns, film, design and the software underneath them.',
		href: 'https://theyoungastronauts.com',
		logo: 'the-young-astronauts',
		links: [{ label: 'theyoungastronauts.com', href: 'https://theyoungastronauts.com' }]
	},
	{
		id: 'vfx',
		name: 'VerifiedX',
		role: 'Co-Founder & CTO',
		// PLACEHOLDER — Tyler writes
		blurb:
			'Financial technology built on Bitcoin: a safer way for people to hold and move what they own.',
		href: 'https://verifiedx.io',
		logo: 'verifiedx',
		links: [{ label: 'verifiedx.io', href: 'https://verifiedx.io' }]
	},
	{
		id: 'open',
		name: 'Building in the open',
		role: 'Engineering, open source, AI workflow',
		// PLACEHOLDER — Tyler writes
		blurb:
			'How I actually work, in public: the tools I build for myself, released as open source, and a channel teaching full-stack engineering.',
		links: [
			{ label: 'Polaris', href: 'https://usepolaris.dev', note: 'open-source AI workflow' },
			{
				label: 'Tyler Codes',
				href: 'https://www.youtube.com/@TylerCodes',
				note: '~4K subscribers'
			},
			{ label: 'GitHub', href: 'https://github.com/tylersavery' }
		]
	}
];

// Lists and order are Tyler's (2026-11-30). Years are from the 2026-10-16 research pass; some are still to
// confirm. PLACEHOLDER — Tyler writes every `line`. Don't invent facts; leave a line blank rather than guess.

// Called out on the home page, in this order.
export const featured: Project[] = [
	{
		slug: 'surf-music',
		name: 'SURF Music',
		role: 'CTO',
		line: 'The platform for music rights and deals, built from the ground up.',
		href: 'https://discover.surf'
	},
	{
		slug: 'hdreye',
		name: 'HDReye',
		role: 'Co-founder',
		line: '',
		href: 'https://www.hdreye.app/'
	},
	{
		slug: 'storyplace',
		name: 'Storyplace',
		role: 'CTO',
		line: '',
		href: 'https://www.storyplace.com/'
	}
];

// The More work page, in this order: recognisable names and award winners, then his ventures and
// products, then smaller work. Every line fits on one line (a test caps them). PLACEHOLDER — Tyler writes;
// these stand-ins come from each project's own site or YA's project page, nothing invented.
export const moreWork: Project[] = [
	{
		slug: 'dangerous-woman',
		name: 'Dangerous Woman',
		role: 'The Young Astronauts',
		line: 'The album campaign for Ariana Grande.',
		// Not on theyoungastronauts.com as its own page; this is YA's Ariana Grande case study.
		href: 'https://theyoungastronauts.com/projects/ariana-grande'
	},
	{
		slug: 'drakes-views',
		name: "Drake's Views",
		role: 'The Young Astronauts',
		line: 'Meme generator for the album launch.',
		href: 'https://theyoungastronauts.com/projects/drakes-views'
	},
	{
		slug: 'nike-nba',
		name: 'Nike × NBA',
		role: 'The Young Astronauts',
		line: '“Heart of the City” jersey campaign.',
		href: 'https://theyoungastronauts.com/projects/nike-nba'
	},
	{
		slug: 'schitts-creek',
		name: "Schitt's Creek",
		role: 'The Young Astronauts',
		line: 'Title treatment and campaigns, five seasons.',
		href: 'https://theyoungastronauts.com/projects/schitts-creek'
	},
	{
		slug: 'kids-in-the-hall',
		name: 'The Kids in the Hall',
		role: 'The Young Astronauts',
		line: 'Key art and trailer for Prime Video.',
		href: 'https://theyoungastronauts.com/projects/kids-in-the-hall'
	},
	{
		// Minimal, per the standing ruling: the firm's own one-line description, nothing more.
		slug: 'lion-s',
		name: 'LION-S',
		role: 'Acting CTO',
		line: 'Systematic investment management.',
		href: 'https://www.lion-s.com'
	},
	{
		slug: 'bfly',
		name: 'Bfly',
		role: 'Co-founder',
		line: 'Save, spend and pay anyone, anywhere.',
		href: 'https://befree.io'
	},
	{
		slug: 'concours',
		name: 'The Concours Club',
		role: 'Lead developer',
		line: 'Members app for an automotive country club.',
		href: 'https://www.theconcoursclub.com/'
	},
	{
		slug: 'beatport',
		name: 'Beatport',
		role: 'The Young Astronauts',
		line: 'BPXX Capsule: twenty years of Beatport.',
		href: 'https://capsule.beatport.com'
	},
	{
		slug: 'swehl',
		name: 'Swehl',
		role: 'The Young Astronauts',
		line: 'A one-stop shop for breastfeeding.',
		href: 'https://swehl.com'
	},
	{
		slug: 'musicounts',
		name: 'MusiCounts',
		role: 'The Young Astronauts',
		line: "For Canada's music education charity.",
		href: 'https://musicounts.ca/en/'
	}
];

export type CreativeWork = {
	slug: string;
	name: string;
	role: string;
	kind: string;
	line: string;
	href?: string;
};

// PLACEHOLDER — Tyler names this section. One item now, room for two or three.
export const creativeTitle = 'Creative';

// Always the full name "A Theater Near You"; never expand or abbreviate it any other way.
export const creative: CreativeWork[] = [
	{
		slug: 'a-theater-near-you',
		name: 'A Theater Near You',
		role: 'Writer & director',
		kind: 'Feature film',
		// PLACEHOLDER — Tyler writes
		line: '',
		// Tyler is adding a request-an-invite page there so the link isn't a dead end.
		href: 'https://www.atnymovie.com'
	}
];

export const contact = {
	// The old site's public address. tylersavery.com's registration was flagged canceled on
	// 2026-11-19: confirm the domain (and its mail) before launch.
	email: 'hi@tylersavery.com',
	booking: 'https://calendar.app.google/8sdvKk4KWPtjzAKh7',
	// PLACEHOLDER — Tyler writes
	line: 'Building something? Tell me about it.'
};

/** Every string on the site, for the guard tests. */
export function allCopy(): string[] {
	return JSON.stringify({
		person,
		awardsLead,
		awards,
		clients,
		lanes,
		featured,
		moreWork,
		creativeTitle,
		creative,
		contact
	})
		.split('"')
		.filter((s) => s.trim().length > 0);
}
