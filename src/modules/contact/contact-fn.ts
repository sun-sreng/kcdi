import { createServerFn } from "@tanstack/react-start"

import { CONTACT_SUBMIT_ERROR } from "./contact-constants"
import { contactSchema } from "./contact-schema"
import { getContactContent, insertContactMessage, sendContactNotification } from "./contact.server"

/** Validates, stores and emails a message from the contact form. A public POST endpoint. */
export const submitContactMessage = createServerFn({ method: "POST" })
  .validator(contactSchema)
  .handler(async ({ data }) => {
    // Bots fill the hidden honeypot field: report success, store nothing.
    if (data.website?.trim()) return { ok: true as const }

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
