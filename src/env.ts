import { defineEnvVars } from '@sveltejs/kit/env';

export const variables = defineEnvVars({
	DATABASE_URL: {
		description: 'libSQL connection string: a local SQLite file, or a Turso database in production.'
	},
	DATABASE_AUTH_TOKEN: {
		description: 'Turso auth token. Not needed for a local SQLite file.',
		schema: (value) => value
	}
});
