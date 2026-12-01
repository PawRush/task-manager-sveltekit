import type { Handle } from '@sveltejs/kit/hooks';
import { SESSION_COOKIE, getSessionUser } from '#lib/server/auth.ts';

export const handle: Handle = async ({ event, resolve }) => {
	const token = event.cookies.get(SESSION_COOKIE);
	// The health check must answer without touching the database.
	const lookup = token && event.route.id !== '/api/health';
	event.locals.user = lookup ? await getSessionUser(token) : null;
	return resolve(event);
};
