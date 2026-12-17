import { env } from "cloudflare:workers"
import { drizzle } from "drizzle-orm/d1"

/**
 * A Drizzle client for the D1 database bound as `DB` in cloudflare.config.ts.
 *
 * The `.server.ts` suffix keeps this module out of the client bundle: call it
 * from a server function, server route or middleware, never from component code.
 */
export function getDb() {
  return drizzle(env.DB)
}
