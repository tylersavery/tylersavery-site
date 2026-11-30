import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import {
	allCopy,
	awards,
	clients,
	contact,
	creative,
	featured,
	lanes,
	moreWork,
	person
} from './content';

const projects = [...featured, ...moreWork];

describe('site content', () => {
	it('no funding, budget or revenue numbers anywhere', () => {
		const forbidden = [
			/\$/,
			/\bUSD\b/,
			/\b(funding|revenue|raised?|budget|valuation|invoice|contract value)\b/i,
			/\b\d+(\.\d+)?\s?[kKmM]\b\s*(round|raise)/
		];
		for (const text of allCopy()) {
			for (const re of forbidden) expect(text).not.toMatch(re);
		}
	});

	it('awards: only real ones, and every unknown one says so', () => {
		expect(awards.length).toBeGreaterThan(0);
		expect(new Set(awards.map((a) => a.id)).size).toBe(awards.length);
		for (const a of awards) {
			expect(a.count).toBeGreaterThanOrEqual(1);
			if (a.status !== 'cleared') expect(a.question, a.id).toBeTruthy();
		}
		expect(awards.find((a) => a.id === 'clio')?.count).toBe(2);
		expect(awards.some((a) => /web/i.test(a.id))).toBe(false);
	});

	it('client slugs are unique and kebab-case', () => {
		expect(new Set(clients.map((c) => c.slug)).size).toBe(clients.length);
		for (const c of clients) expect(c.slug).toMatch(/^[a-z0-9-]+$/);
	});

	it('every logo that exists is a single-colour SVG', () => {
		const slugs = [
			...clients.map((c) => c.slug),
			...lanes.flatMap((l) => (l.logo ? [l.logo] : []))
		];
		expect(slugs.length).toBeGreaterThan(0);
		for (const slug of slugs) {
			const file = join('static', 'logos', `${slug}.svg`);
			expect(existsSync(file), file).toBe(true);
			const svg = readFileSync(file, 'utf8');
			expect(svg, slug).not.toMatch(/<script|<foreignObject|<image/i);
			const colours = svg.match(/#[0-9a-f]{3,8}\b|rgba?\([^)]*\)/gi) ?? [];
			expect(colours, slug).toEqual([]);
		}
	});

	it('three lanes, SURF first among the featured projects', () => {
		expect(lanes.map((l) => l.id)).toEqual(['ya', 'vfx', 'open']);
		expect(featured[0].slug).toBe('surf-music');
		expect(new Set(projects.map((p) => p.slug)).size).toBe(projects.length);
	});

	it("Tyler's project lists, in his order", () => {
		expect(featured.map((p) => p.slug)).toEqual(['surf-music', 'hdreye', 'storyplace']);
		for (const p of featured) expect(p.href, p.slug).toMatch(/^https:\/\//);
		expect(moreWork.map((p) => p.name)).toEqual([
			'Dangerous Woman',
			"Drake's Views",
			'Nike × NBA',
			"Schitt's Creek",
			'The Kids in the Hall',
			'LION-S',
			'Bfly',
			'The Concours Club',
			'Beatport',
			'Swehl',
			'MusiCounts'
		]);
		for (const text of allCopy()) expect(text).not.toMatch(/Butterfly/);
	});

	it('LION-S stays minimal: one short line, no figures', () => {
		const lion = moreWork.find((p) => p.slug === 'lion-s');
		expect(lion?.line.length).toBeLessThanOrEqual(40);
		expect(lion?.line).not.toMatch(/\d/);
	});

	it('every More work project has a one-line blurb and a link', () => {
		for (const p of moreWork) {
			expect(p.line.length, p.slug).toBeGreaterThan(0);
			expect(p.line.length, p.slug).toBeLessThanOrEqual(46);
			expect(p.href, p.slug).toMatch(/^https:\/\//);
		}
	});

	it('creative: one to three items, A Theater Near You by its full name', () => {
		expect(creative.length).toBeGreaterThanOrEqual(1);
		expect(creative.length).toBeLessThanOrEqual(3);
		for (const text of allCopy()) expect(text).not.toMatch(/\bATNY\b/);
		expect(creative[0].name).toBe('A Theater Near You');
	});

	it('the headshot variant exists in both formats', () => {
		if (!person.headshot) return expect(person.headshot).toBeNull();
		for (const ext of ['avif', 'webp']) {
			const file = join('static', 'headshot', `${person.headshot.variant}.${ext}`);
			expect(existsSync(file), file).toBe(true);
		}
	});

	it('the share card exists at 1200x630', () => {
		const png = readFileSync(join('static', 'og.png'));
		expect(png.readUInt32BE(16)).toBe(1200);
		expect(png.readUInt32BE(20)).toBe(630);
	});

	it('contact has the email and the booking link', () => {
		expect(contact.email).toMatch(/^[^@\s]+@[^@\s]+\.[a-z]+$/);
		expect(contact.booking).toBe('https://calendar.app.google/8sdvKk4KWPtjzAKh7');
	});
});
