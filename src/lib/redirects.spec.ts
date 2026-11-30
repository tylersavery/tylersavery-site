import { describe, expect, it } from 'vitest';
import { legacyRedirect } from './redirects';

describe('legacyRedirect', () => {
	it('sends old-site paths somewhere sensible', () => {
		expect(legacyRedirect('/contact')).toBe('/#contact');
		expect(legacyRedirect('/contact/')).toBe('/#contact');
		expect(legacyRedirect('/project/surf-music')).toBe('/work');
		expect(legacyRedirect('/project')).toBe('/work');
		expect(legacyRedirect('/random')).toBe('/work');
	});

	it('leaves current pages alone', () => {
		expect(legacyRedirect('/')).toBeNull();
		expect(legacyRedirect('/work')).toBeNull();
		expect(legacyRedirect('/projects-and-more')).toBeNull();
	});
});
