import { defineConfig } from "prisma/config";

/**
 * Prisma 7 moved connection URLs out of schema.prisma into this file.
 *
 * This is what migrations run against. On Supabase that must be a session
 * connection (port 5432), not the transaction pooler (6543): migrations need a
 * real session and fail through pgbouncer. So DIRECT_URL when set, else
 * DATABASE_URL (fine locally, where there is only one). The application itself
 * uses the pooled DATABASE_URL, passed to the adapter in lib/db.ts.
 *
 * Read without throwing: `prisma generate` runs on install and needs no
 * database, so a missing URL must not break it.
 *
 * "When set" has to mean "set to something". This was `DIRECT_URL ?? DATABASE_URL`,
 * and `??` falls back only on undefined — but .env.example ships `DIRECT_URL=`
 * empty and tells you to leave it that way locally. So copying the example file
 * as the README says, then running a migration, failed with "Connection url is
 * empty": the empty string won the fallback it was meant to lose.
 */
const firstSet = (...values: Array<string | undefined>) =>
  values.map((v) => v?.trim()).find((v) => v) ?? "";

export default defineConfig({
  schema: "prisma/schema.prisma",
  datasource: {
    url: firstSet(process.env.DIRECT_URL, process.env.DATABASE_URL),
  },
  migrations: {
    path: "prisma/migrations",
    seed: "tsx prisma/seed.ts",
  },
});
