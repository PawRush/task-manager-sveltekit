import { error } from '@sveltejs/kit';
import { asc, eq } from 'drizzle-orm';
import { db } from '#lib/server/db/index.ts';
import { task } from '#lib/server/db/schema.ts';
import type { RequestHandler } from './$types';

const columns = { id: task.id, title: task.title, completed: task.completed, createdAt: task.createdAt };

export const GET: RequestHandler = async ({ locals }) => {
	if (!locals.user) error(401, 'Not signed in');

	const tasks = await db.select(columns).from(task).where(eq(task.userId, locals.user.id)).orderBy(asc(task.createdAt));
	return Response.json(tasks);
};

export const POST: RequestHandler = async ({ locals, request }) => {
	if (!locals.user) error(401, 'Not signed in');

	const body = await request.json().catch(() => null);
	const title = typeof body?.title === 'string' ? body.title.trim() : '';
	if (!title || title.length > 200) error(400, 'title must be between 1 and 200 characters');

	const [created] = await db.insert(task).values({ userId: locals.user.id, title }).returning(columns);
	return Response.json(created, { status: 201 });
};
