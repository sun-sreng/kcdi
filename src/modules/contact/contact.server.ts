import { getRequestHeader, getRequestUrl } from "@tanstack/react-start/server"
import { env } from "cloudflare:workers"
import { like } from "drizzle-orm"

import { getDb } from "@/infrastructure/db.server"
import { TURNSTILE_TEST_SECRET, verifyTurnstileToken } from "@/infrastructure/turnstile.server"
import { siteSettings } from "@/modules/settings/settings-table"

import { CONTACT_TURNSTILE_ACTION } from "./contact-constants"
import { type ContactContent, parseContactContent } from "./contact-content-schema"
import { buildContactNotificationEmail } from "./contact-email"
import { contactMessages } from "./contact-table"
import type { ContactMessage } from "./contact-type"

/**
 * Whether a Turnstile token proves the sender passed the contact form's check.
 * Server-only. A token works once. Dev uses the test keys, which report no action and a fixed hostname.
 */
export function verifyContactSender(token: string): Promise<boolean> {
  return verifyTurnstileToken({
    token,
    secret: import.meta.env.DEV ? TURNSTILE_TEST_SECRET : env.TURNSTILE_SECRET,
    remoteIp: getRequestHeader("cf-connecting-ip"),
    expected: import.meta.env.DEV ? null : { action: CONTACT_TURNSTILE_ACTION, hostname: getRequestUrl().hostname },
  })
}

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

/** Reads the /contact page content from site_settings. Server-only. Throws if a key is missing or invalid. */
export async function getContactContent(): Promise<ContactContent> {
  const rows = await getDb().select({ key: siteSettings.key, value: siteSettings.value }).from(siteSettings).where(like(siteSettings.key, "contact.%"))
  return parseContactContent(rows)
}
