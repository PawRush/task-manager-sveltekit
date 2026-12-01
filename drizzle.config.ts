import { defineConfig } from 'drizzle-kit';

if (!process.env.DATABASE_URL) throw new Error('DATABASE_URL is not set');

export default defineConfig({
	schema: './src/lib/server/db/schema.ts',
	// `turso` is drizzle-kit's libSQL dialect: it handles local `file:` URLs and remote Turso databases alike.
	dialect: 'turso',
	dbCredentials: { url: process.env.DATABASE_URL, authToken: process.env.DATABASE_AUTH_TOKEN },
	verbose: true,
	strict: true
});
