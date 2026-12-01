import { fail, redirect } from '@sveltejs/kit';
import { eq } from 'drizzle-orm';
import { createSession, parseCredentials, verifyPassword } from '#lib/server/auth.ts';
import { db } from '#lib/server/db/index.ts';
import { user } from '#lib/server/db/schema.ts';
import type { Actions, PageServerLoad } from './$types';

export const load: PageServerLoad = ({ locals }) => {
	if (locals.user) redirect(303, '/');
};

export const actions = {
	default: async ({ request, cookies }) => {
		const { email, password } = parseCredentials(await request.formData());

		const [existing] = await db.select().from(user).where(eq(user.email, email));
		if (!existing || !(await verifyPassword(password, existing.passwordHash))) {
			return fail(400, { email, error: 'Incorrect email or password.' });
		}

		await createSession(cookies, existing.id);
		redirect(303, '/');
	}
} satisfies Actions;
