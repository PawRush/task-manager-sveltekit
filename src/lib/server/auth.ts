import { createHash, randomBytes, scrypt, timingSafeEqual } from 'node:crypto';
import { promisify } from 'node:util';
import { eq } from 'drizzle-orm';
import type { Cookies } from '@sveltejs/kit';
import { db } from './db';
import { session, user } from './db/schema';

const scryptAsync = promisify(scrypt) as (password: string, salt: Buffer, keylen: number) => Promise<Buffer>;

export const SESSION_COOKIE = 'session';
const SESSION_TTL_MS = 1000 * 60 * 60 * 24 * 30;

export async function hashPassword(password: string) {
	const salt = randomBytes(16);
	const hash = await scryptAsync(password, salt, 64);
	return `${salt.toString('hex')}:${hash.toString('hex')}`;
}

export async function verifyPassword(password: string, stored: string) {
	const [salt, hash] = stored.split(':').map((part) => Buffer.from(part, 'hex'));
	return timingSafeEqual(hash, await scryptAsync(password, salt, hash.length));
}

const hashToken = (token: string) => createHash('sha256').update(token).digest('hex');

/** Creates a session row and sets its token as an HTTP-only cookie. */
export async function createSession(cookies: Cookies, userId: string) {
	const token = randomBytes(32).toString('base64url');
	const expiresAt = new Date(Date.now() + SESSION_TTL_MS);
	await db.insert(session).values({ id: hashToken(token), userId, expiresAt });
	// `httpOnly` and `secure` are SvelteKit's defaults; `secure` is relaxed on http://localhost.
	cookies.set(SESSION_COOKIE, token, { path: '/', httpOnly: true, sameSite: 'lax', expires: expiresAt });
}

/** Returns the user the session token belongs to, or `null` if it is unknown or expired. */
export async function getSessionUser(token: string) {
	const id = hashToken(token);
	const [row] = await db
		.select({ id: user.id, email: user.email, expiresAt: session.expiresAt })
		.from(session)
		.innerJoin(user, eq(session.userId, user.id))
		.where(eq(session.id, id));
	if (!row) return null;
	if (row.expiresAt.getTime() <= Date.now()) {
		await db.delete(session).where(eq(session.id, id));
		return null;
	}
	return { id: row.id, email: row.email };
}

export async function deleteSession(cookies: Cookies) {
	const token = cookies.get(SESSION_COOKIE);
	if (token) await db.delete(session).where(eq(session.id, hashToken(token)));
	cookies.delete(SESSION_COOKIE, { path: '/' });
}

/** Reads and validates the sign-in / sign-up form fields. */
export function parseCredentials(data: FormData) {
	const email = String(data.get('email') ?? '').trim().toLowerCase();
	const password = String(data.get('password') ?? '');
	return { email, password, valid: /^[^@\s]+@[^@\s]+$/.test(email) && password.length >= 8 };
}
