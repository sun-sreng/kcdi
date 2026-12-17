import { getDb } from "@/infrastructure/db.server"

import { contactMessages } from "./contact-table"
import type { ContactMessage } from "./contact-type"

/** Stores a validated contact message. Server-only: import it from server function handlers. */
export async function insertContactMessage({ name, email, subject, message }: ContactMessage): Promise<void> {
  await getDb().insert(contactMessages).values({ name, email, subject, message })
}
