import { existsSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { all, hand } from './index';

describe('card data', () => {
	it('every card is complete', () => {
		expect(all.length).toBeGreaterThan(0);
		for (const c of all) {
			expect(c.slug).toMatch(/^[a-z0-9-]+$/);
			expect(c.name.length).toBeGreaterThan(0);
			expect(c.typeLine.length).toBeGreaterThan(0);
			expect(c.role.length).toBeGreaterThan(0);
			expect(c.rules.length).toBeGreaterThan(0);
			expect(c.since).toBeGreaterThanOrEqual(2008);
			expect(c.power.value.length).toBeGreaterThan(0);
			expect(c.toughness.value.length).toBeGreaterThan(0);
			expect(c.art.src).toMatch(/^\/cards\//);
			expect(c.art.alt.length).toBeGreaterThan(0);
			expect(c.accent).toMatch(/^#[0-9a-f]{6}$/i);
			expect(c.links.length).toBeGreaterThan(0);
			if (c.kind === 'saga') {
				expect(c.chapters?.length).toBeGreaterThan(0);
			} else {
				expect(c.stack.length).toBeGreaterThan(0);
			}
		}
	});

	it('slugs and collector numbers are unique', () => {
		expect(new Set(all.map((c) => c.slug)).size).toBe(all.length);
		const numbers = all.map((c) => c.number).filter(Boolean);
		expect(new Set(numbers).size).toBe(numbers.length);
	});

	it('the hand is six cards from the set', () => {
		expect(hand).toHaveLength(6);
		for (const c of hand) expect(all).toContain(c);
	});

	it('every art file exists on disk', () => {
		for (const c of all) {
			expect(existsSync(join('static', c.art.src)), c.art.src).toBe(true);
		}
	});

	it('no funding or budget numbers anywhere', () => {
		const forbidden = [
			/\$/,
			/\bUSD\b/,
			/\b(funding|revenue|raised?|budget|valuation|invoice|contract value)\b/i,
			/\b\d+(\.\d+)?\s?[kKmM]\b\s*(round|raise)/
		];
		for (const c of all) {
			for (const [key, value] of Object.entries(c)) {
				const text = typeof value === 'string' ? value : JSON.stringify(value);
				for (const re of forbidden) {
					expect(text, `${c.slug}.${key}`).not.toMatch(re);
				}
			}
		}
	});
});
