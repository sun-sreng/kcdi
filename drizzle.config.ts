import { defineConfig } from "drizzle-kit"

// drizzle-kit only generates SQL migrations from the table definitions.
// They are applied with `cf d1 migrations apply` (bun run db:migrate / db:migrate:remote).
export default defineConfig({
  dialect: "sqlite",
  schema: "./src/modules/**/*-table.ts",
  out: "./migrations",
})
