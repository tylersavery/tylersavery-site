import { redirect } from '@sveltejs/kit';
import type { Handle } from '@sveltejs/kit/hooks';
import { legacyRedirect } from '#lib/redirects';

export const handle: Handle = async ({ event, resolve }) => {
	const to = legacyRedirect(event.url.pathname);
	if (to) redirect(308, to);
	return resolve(event);
};
