import { fail, redirect } from '@sveltejs/kit';
import { createSession, hashPassword, parseCredentials } from '#lib/server/auth.ts';
import { db } from '#lib/server/db/index.ts';
import { user } from '#lib/server/db/schema.ts';
import type { Actions, PageServerLoad } from './$types';

export const load: PageServerLoad = ({ locals }) => {
	if (locals.user) redirect(303, '/');
};

export const actions = {
	default: async ({ request, cookies }) => {
		const { email, password, valid } = parseCredentials(await request.formData());
		if (!valid) {
			return fail(400, { email, error: 'Enter a valid email and a password of at least 8 characters.' });
		}

		const [created] = await db
			.insert(user)
			.values({ email, passwordHash: await hashPassword(password) })
			.onConflictDoNothing({ target: user.email })
			.returning({ id: user.id });
		if (!created) {
			return fail(400, { email, error: 'An account with this email already exists.' });
		}

		await createSession(cookies, created.id);
		redirect(303, '/');
	}
} satisfies Actions;
