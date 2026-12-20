import { z } from "zod"

/** Validates a contact message. Used by the form before sending and by the server function. */
export const contactSchema = z.object({
  name: z.string().trim().min(1, "Name is required").max(100, "Name must be at most 100 characters"),
  email: z.string().trim().min(1, "Email is required").max(254, "Email must be at most 254 characters").pipe(z.email("Enter a valid email address")),
  subject: z.string().trim().min(1, "Subject is required").max(200, "Subject must be at most 200 characters"),
  message: z.string().trim().min(1, "Message is required").max(5000, "Message must be at most 5000 characters"),
  /** Honeypot: hidden from people, filled in by bots. */
  website: z.string().optional(),
})

/** What the server function receives: the message plus the Turnstile token (2048 characters at most). */
export const contactSubmissionSchema = contactSchema.extend({
  turnstileToken: z.string().min(1).max(2048),
})
