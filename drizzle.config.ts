import "dotenv/config";
import { defineConfig } from "drizzle-kit";

/**
 * Drizzle Kit configuration.
 *
 * `DATABASE_URL` is read from the environment (or the local .env file via
 * `dotenv/config`). This means the SAME config works against the local
 * development database and against Neon PostgreSQL in production — just set
 * `DATABASE_URL` accordingly.
 *
 * Commands (see package.json):
 *   npm run db:generate   → create SQL migration files from the schema
 *   npm run db:push       → apply the schema to the connected database
 *   npm run db:studio     → open Drizzle Studio (database GUI)
 */
const url =
  process.env.DATABASE_URL ??
  "postgresql://postgres:postgres@127.0.0.1:5432/app_db";

if (!process.env.DATABASE_URL) {
  // Helpful warning, never throws (fallback above keeps local dev working).
  console.warn(
    "[drizzle.config] DATABASE_URL is not set — falling back to the local database.",
  );
}

export default defineConfig({
  dialect: "postgresql",
  schema: "./src/db/schema.ts",
  out: "./drizzle",
  dbCredentials: {
    url,
  },
  // `verbose` prints the SQL being applied (helpful for debugging).
  // NOTE: we intentionally do NOT set `strict: true`. Strict mode forces an
  // interactive confirmation prompt for every statement, which crashes in
  // non-TTY environments (CI, Vercel build, piped shells). Without it, safe
  // operations (CREATE TABLE on a fresh database) apply non-interactively,
  // and drizzle-kit only prompts for genuinely destructive changes.
  verbose: true,
});
