# Task Manager (SvelteKit)

A small task manager: sign up with an email and password, then create, complete and delete your own tasks.

- [SvelteKit 3](https://svelte.dev/docs/kit) with Svelte 5, server-rendered.
- Pages (`/`, `/sign-in`, `/sign-up`) use `+page.server.ts` loads and form actions, progressively enhanced with `use:enhance`.
- A JSON API under `/api/tasks` (`GET`, `POST`, `PATCH /:id`, `DELETE /:id`) plus `GET /api/health`. The tasks page reads and writes through this API with SvelteKit's `fetch`, which forwards the session cookie.
- Hand-written sessions: passwords are hashed with scrypt, the session token lives in an HTTP-only cookie and only its SHA-256 is stored. `src/hooks.server.ts` resolves the cookie to `locals.user`.
- [Drizzle ORM](https://orm.drizzle.team) on libSQL: a local SQLite file in development, [Turso](https://turso.tech) in production.

## Run locally

Requires Node.js 22.17 or later. No account, service or secret is needed.

```sh
cp .env.example .env    # DATABASE_URL=file:local.db
npm install
npm run db:migrate      # creates local.db from the migrations in drizzle/
npm run dev             # http://localhost:5173
```

To run the production build instead:

```sh
npm run build
npm run preview -- --port 4103    # http://localhost:4103
```

Open the app on `localhost`, not `127.0.0.1`: outside development the session cookie is `Secure`, and browsers only exempt `http://localhost` from that.

After changing `src/lib/server/db/schema.ts`, run `npm run db:generate` and commit the new migration.

## Deployment

The app is set up for [Vercel](https://vercel.com/docs/frameworks/full-stack/sveltekit) through `@sveltejs/adapter-vercel` in `vite.config.ts`. Vercel detects SvelteKit, so no `vercel.json` is needed.

1. Create a Turso database and apply the migrations to it:
   `DATABASE_URL=libsql://... DATABASE_AUTH_TOKEN=... npm run db:migrate`
2. Import the repository in Vercel and set `DATABASE_URL` and `DATABASE_AUTH_TOKEN` as environment variables.
3. Deploy (`git push`, or `npx vercel`).

A `file:` database cannot be used on Vercel, because functions have no persistent disk.
