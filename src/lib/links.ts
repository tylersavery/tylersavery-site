/** Attributes for a link: off-site links open in a new tab, on-site and mailto links stay put. */
export function linkAttrs(href: string | undefined): { target?: '_blank'; rel?: string } {
	return href && /^https?:\/\//.test(href) ? { target: '_blank', rel: 'noopener noreferrer' } : {};
}
