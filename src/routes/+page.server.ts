import { fail, redirect } from '@sveltejs/kit';
import type { Task } from '#lib';
import { deleteSession } from '#lib/server/auth.ts';
import type { Actions, PageServerLoad } from './$types';

type Fetch = typeof fetch;

/** Calls the app's own JSON API; `event.fetch` forwards the session cookie. */
async function api(fetch: Fetch, path: string, method = 'GET', body?: unknown) {
	const response = await fetch(path, {
		method,
		headers: body === undefined ? undefined : { 'content-type': 'application/json' },
		body: body === undefined ? undefined : JSON.stringify(body)
	});
	if (response.status === 401) redirect(303, '/sign-in');
	return response;
}

async function failure(response: Response) {
	const { message } = await response.json();
	return fail(response.status, { error: String(message) });
}

export const load: PageServerLoad = async ({ locals, fetch }) => {
	if (!locals.user) redirect(303, '/sign-in');

	const response = await api(fetch, '/api/tasks');
	return { email: locals.user.email, tasks: (await response.json()) as Task[] };
};

export const actions = {
	create: async ({ request, fetch }) => {
		const data = await request.formData();
		const response = await api(fetch, '/api/tasks', 'POST', { title: data.get('title') });
		if (!response.ok) return failure(response);
	},

	toggle: async ({ request, fetch }) => {
		const data = await request.formData();
		const response = await api(fetch, `/api/tasks/${data.get('id')}`, 'PATCH', {
			completed: data.get('completed') === 'true'
		});
		if (!response.ok) return failure(response);
	},

	delete: async ({ request, fetch }) => {
		const data = await request.formData();
		const response = await api(fetch, `/api/tasks/${data.get('id')}`, 'DELETE');
		if (!response.ok) return failure(response);
	},

	signOut: async ({ cookies }) => {
		await deleteSession(cookies);
		redirect(303, '/sign-in');
	}
} satisfies Actions;
