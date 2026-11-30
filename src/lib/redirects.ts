/** Old tylersavery.com paths (the previous site) and where they land now. */
export function legacyRedirect(pathname: string): string | null {
	const path = pathname.replace(/\/+$/, '') || '/';
	if (path === '/contact') return '/#contact';
	if (path === '/random' || path === '/project' || path.startsWith('/project/')) return '/work';
	return null;
}
