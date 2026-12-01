import { error } from '@sveltejs/kit';
import { and, eq } from 'drizzle-orm';
import { db } from '#lib/server/db/index.ts';
import { task } from '#lib/server/db/schema.ts';
import type { RequestHandler } from './$types';

export const PATCH: RequestHandler = async ({ locals, params, request }) => {
	if (!locals.user) error(401, 'Not signed in');

	const body = await request.json().catch(() => null);
	if (typeof body?.completed !== 'boolean') error(400, 'completed must be a boolean');

	const [updated] = await db
		.update(task)
		.set({ completed: body.completed })
		.where(and(eq(task.id, params.id), eq(task.userId, locals.user.id)))
		.returning({ id: task.id, title: task.title, completed: task.completed, createdAt: task.createdAt });
	if (!updated) error(404, 'Task not found');

	return Response.json(updated);
};

export const DELETE: RequestHandler = async ({ locals, params }) => {
	if (!locals.user) error(401, 'Not signed in');

	const deleted = await db
		.delete(task)
		.where(and(eq(task.id, params.id), eq(task.userId, locals.user.id)))
		.returning({ id: task.id });
	if (deleted.length === 0) error(404, 'Task not found');

	return new Response(null, { status: 204 });
};
