import type { z } from "zod"

import type { contactSchema } from "./contact-schema"

/** What the form holds and sends. */
export type ContactFormValues = z.input<typeof contactSchema>

/** A validated, trimmed message, as stored. */
export type ContactMessage = z.output<typeof contactSchema>
