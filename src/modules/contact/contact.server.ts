import { getDb } from "@/infrastructure/d1.server"

import type { ContactMessage } from "./contact-type"

/** Stores a validated contact message. Server-only: import it from server function handlers. */
export async function insertContactMessage({ name, email, subject, message }: ContactMessage): Promise<void> {
  await getDb().prepare("INSERT INTO contact_messages (name, email, subject, message) VALUES (?, ?, ?, ?)").bind(name, email, subject, message).run()
}
