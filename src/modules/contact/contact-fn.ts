import { createServerFn } from "@tanstack/react-start"

import { CONTACT_SUBMIT_ERROR } from "./contact-constants"
import { contactSchema } from "./contact-schema"
import { insertContactMessage } from "./contact.server"

/** Validates and stores a message from the contact form. A public POST endpoint. */
export const submitContactMessage = createServerFn({ method: "POST" })
  .validator(contactSchema)
  .handler(async ({ data }) => {
    // Bots fill the hidden honeypot field: report success, store nothing.
    if (data.website?.trim()) return { ok: true as const }

    try {
      await insertContactMessage(data)
      console.log("Submit contact message successful")
    } catch (error) {
      console.error("Failed to store contact message", error)
      throw new Error(CONTACT_SUBMIT_ERROR)
    }

    return { ok: true as const }
  })
