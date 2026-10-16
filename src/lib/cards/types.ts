export type Lang = 'dart' | 'python' | 'javascript' | 'typescript' | 'swift' | 'go' | 'rust';

/** Mana pips: one per language, in the language's own brand colour. */
export const LANGS: Record<Lang, { name: string; glyph: string; color: string; ink: string }> = {
	dart: { name: 'Dart', glyph: 'D', color: '#0ec2b6', ink: '#06302d' },
	python: { name: 'Python', glyph: 'Py', color: '#3776ab', ink: '#eaf2fb' },
	javascript: { name: 'JavaScript', glyph: 'JS', color: '#f0db4f', ink: '#2b2600' },
	typescript: { name: 'TypeScript', glyph: 'TS', color: '#3178c6', ink: '#eaf2fb' },
	swift: { name: 'Swift', glyph: 'Sw', color: '#f05138', ink: '#fff2ef' },
	go: { name: 'Go', glyph: 'Go', color: '#00add8', ink: '#032b33' },
	rust: { name: 'Rust', glyph: 'Rs', color: '#c7612b', ink: '#fff3ea' }
};

export type Rarity = 'common' | 'uncommon' | 'rare' | 'mythic';
export type Kind = 'company' | 'product' | 'client' | 'saga' | 'creature';

export interface Stat {
	value: string;
	label: string;
}

export interface Art {
	src: string;
	alt: string;
	artist?: string;
	/** CSS object-position, to nudge a tile inside the art box. Default "center". */
	position?: string;
	/** "cover" (default) crops to fill; "contain" letterboxes onto `bg`. */
	fit?: 'cover' | 'contain';
	/** Letterbox colour behind a "contain" tile. */
	bg?: string;
}

export interface Card {
	slug: string;
	name: string;
	kind: Kind;
	/** "Legendary Company — Layer 1 · Bitcoin sidechain" */
	typeLine: string;
	/** Pips, in order. Languages only. Empty for a saga. */
	stack: Lang[];
	rarity: Rarity;
	/** Active right now. */
	foil: boolean;
	since: number;
	until?: number;
	/** "Co-founder" / "CTO" / "Writer & director" */
	role: string;
	/** Tyler's copy. */
	rules: string;
	/** Tyler's copy, one italic line. */
	flavor: string;
	power: Stat;
	toughness: Stat;
	art: Art;
	links: { label: string; href: string }[];
	/** Frame colour. */
	accent: string;
	/** Collector number in the set, "02/24". */
	number?: string;
	/** Saga only: the chapters, in order. */
	chapters?: string[];
	/** The long story on the card page. */
	body?: string;
}
