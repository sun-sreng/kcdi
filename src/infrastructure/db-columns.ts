import { sql } from "drizzle-orm"
import { text } from "drizzle-orm/sqlite-core"

/** A required text column that defaults to the insert time, as an ISO 8601 UTC string. */
export const isoTimestamp = (name: string) =>
  text(name)
    .notNull()
    .default(sql`(strftime('%Y-%m-%dT%H:%M:%fZ', 'now'))`)
