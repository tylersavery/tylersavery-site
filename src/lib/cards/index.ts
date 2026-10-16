import type { Card } from './types';
import { youngAstronauts } from './young-astronauts';
import { verifiedx } from './verifiedx';
import { surfMusic } from './surf-music';
import { hdreye } from './hdreye';
import { atny } from './atny';
import { butterfly } from './butterfly';

/** The hero hand, in order. Six cards: Tyler's pick, 2026-10-16. */
export const hand: Card[] = [youngAstronauts, verifiedx, surfMusic, hdreye, atny, butterfly];

/** Every card in the set. */
export const all: Card[] = [...hand];

export const bySlug = (slug: string): Card | undefined => all.find((c) => c.slug === slug);

export type { Card } from './types';
