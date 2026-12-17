import { env } from "cloudflare:workers"

import { getDb } from "@/infrastructure/db.server"

import { buildContactNotificationEmail } from "./contact-email"
import { contactMessages } from "./contact-table"
import type { ContactMessage } from "./contact-type"

/** Stores a validated contact message. Server-only: import it from server function handlers. */
export async function insertContactMessage({ name, email, subject, message }: ContactMessage): Promise<void> {
  await getDb().insert(contactMessages).values({ name, email, subject, message })
}

/**
 * Emails the site owner about a validated contact message, through the EMAIL
 * binding in cloudflare.config.ts. Server-only. Rejects if the send fails.
 */
export async function sendContactNotification(message: ContactMessage): Promise<void> {
  await env.EMAIL.send(buildContactNotificationEmail(message, { from: env.CONTACT_EMAIL_FROM, to: env.CONTACT_EMAIL_TO }))
}
