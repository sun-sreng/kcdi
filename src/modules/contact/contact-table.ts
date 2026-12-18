import { integer, sqliteTable, text } from "drizzle-orm/sqlite-core"

import { isoTimestamp } from "../../infrastructure/db-columns"

/** Messages sent through the contact form on /contact. */
export const contactMessages = sqliteTable("contact_messages", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  name: text("name").notNull(),
  email: text("email").notNull(),
  subject: text("subject").notNull(),
  message: text("message").notNull(),
  createdAt: isoTimestamp("created_at"),
})
