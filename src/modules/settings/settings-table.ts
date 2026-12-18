import { sqliteTable, text } from "drizzle-orm/sqlite-core"

import { isoTimestamp } from "../../infrastructure/db-columns"

/**
 * Editable site content, one JSON value per key (e.g. "contact.channels").
 * Each page validates its own keys when it reads them.
 */
export const siteSettings = sqliteTable("site_settings", {
  key: text("key").primaryKey(),
  value: text("value", { mode: "json" }).notNull(),
  updatedAt: isoTimestamp("updated_at"),
})
