import { describe, expect, it } from 'vitest';
import { linkAttrs } from './links';

describe('linkAttrs', () => {
	it('opens off-site links in a new tab', () => {
		expect(linkAttrs('https://usepolaris.dev')).toEqual({
			target: '_blank',
			rel: 'noopener noreferrer'
		});
		expect(linkAttrs('http://example.com')).toEqual({
			target: '_blank',
			rel: 'noopener noreferrer'
		});
	});

	it('leaves on-site, anchor and mailto links alone', () => {
		expect(linkAttrs('/work')).toEqual({});
		expect(linkAttrs('#contact')).toEqual({});
		expect(linkAttrs('mailto:hi@tylersavery.com')).toEqual({});
		expect(linkAttrs(undefined)).toEqual({});
	});
});
