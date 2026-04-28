# Case dei Nobili Next.js migration

This project is a Next.js/Vercel version of the Laravel site.

## Local Node

The current Next.js documentation requires Node 20.9+ for new projects. This repo pins Vercel/local tooling to Node 20 via `.nvmrc`, `.node-version`, and `package.json#engines`.

## Data

The public property data is exported from the Laravel SQLite database into `src/data/properties.json`.

The full SQLite export, including contact inquiries and newsletter subscribers, is stored locally at `database/seed/current-data.json` and is intentionally gitignored because it contains real user data.

## Vercel setup

1. Create a Postgres database (Neon, Supabase, or a Vercel Marketplace Postgres integration).
2. Set the environment variables from `.env.example`.
3. Run `npm run db:schema` with `DATABASE_URL` configured.
4. If you want to migrate the current local data, run `npm run db:seed` from a trusted machine with `DATABASE_URL` configured.

## Security note

The Laravel public PHP maintenance files were not copied into `public/`. On Vercel, PHP files would be served as static text, which would be unsafe.
