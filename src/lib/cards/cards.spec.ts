import { describe, expect, it } from 'vitest';
import { verifiedx } from './verifiedx';
import type { Card } from './types';

const cards: Card[] = [verifiedx];

describe('card data', () => {
	it('every card is complete', () => {
		for (const c of cards) {
			expect(c.slug).toMatch(/^[a-z0-9-]+$/);
			expect(c.name.length).toBeGreaterThan(0);
			expect(c.stack.length).toBeGreaterThan(0);
			expect(c.rules.length).toBeGreaterThan(0);
			expect(c.art.src).toMatch(/^\/cards\//);
			expect(c.accent).toMatch(/^#[0-9a-f]{6}$/i);
		}
	});

	it('slugs are unique', () => {
		expect(new Set(cards.map((c) => c.slug)).size).toBe(cards.length);
	});

	it('no funding or budget numbers anywhere', () => {
		for (const c of cards) {
			const text = JSON.stringify(c);
			expect(text).not.toMatch(/\$|USD|\b\d+\s?[kKmM]\b.*(round|raise|revenue|budget)/);
		}
	});
});
