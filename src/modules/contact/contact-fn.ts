import { createServerFn } from "@tanstack/react-start"

import { CONTACT_SUBMIT_ERROR, CONTACT_VERIFY_ERROR } from "./contact-constants"
import { contactSubmissionSchema } from "./contact-schema"
import { getContactContent, insertContactMessage, sendContactNotification, verifyContactSender } from "./contact.server"

/** Validates, checks with Turnstile, stores and emails a message from the contact form. A public POST endpoint. */
export const submitContactMessage = createServerFn({ method: "POST" })
  .validator(contactSubmissionSchema)
  .handler(async ({ data }) => {
    // Bots fill the hidden honeypot field: report success, store nothing.
    if (data.website?.trim()) return { ok: true as const }

    if (!(await verifyContactSender(data.turnstileToken))) return { ok: false as const, error: CONTACT_VERIFY_ERROR }

    try {
      await insertContactMessage(data)
    } catch (error) {
      console.error("Failed to store contact message", error)
      throw new Error(CONTACT_SUBMIT_ERROR)
    }

    // The message is already stored, so a failed email is logged, not shown to the sender.
    try {
      await sendContactNotification(data)
    } catch (error) {
      console.error("Failed to email contact message", error)
    }

    return { ok: true as const }
  })

/** The /contact page content (copy, channels, topics, social links) from D1. */
export const fetchContactContent = createServerFn({ method: "GET" }).handler(() => getContactContent())
