import { bindings, type CloudflareConfig } from "cf/config"

/** Where contact-form notifications go. The EMAIL binding can send nowhere else. */
const CONTACT_EMAIL_TO = "sun.sreng123@gmail.com"
/** Sender for contact-form notifications: must be on a domain onboarded to Email Sending. */
const CONTACT_EMAIL_FROM = "contact@gmana.co"

export default {
  worker: {
    name: "kcdi",
    compatibilityDate: "2026-12-08",
    /** Must also be in the Turnstile widget's domain list, or the contact form rejects every message. */
    domains: ["kcdi.gmana.co"],
    observability: {
      enabled: true,
    },
    entrypoint: "@tanstack/react-start/server-entry",
    env: {
      DB: bindings.d1({
        id: "3cc9acee-f893-451f-a141-e6982af95825",
        name: "kcdi",
      }),
      EMAIL: bindings.sendEmail({
        destinationAddress: CONTACT_EMAIL_TO,
        allowedSenderAddresses: [CONTACT_EMAIL_FROM],
      }),
      /** Secret key of the Turnstile widget on the contact form. */
      TURNSTILE_SECRET: bindings.secret(),
      CONTACT_EMAIL_TO: bindings.text(CONTACT_EMAIL_TO),
      CONTACT_EMAIL_FROM: bindings.text(CONTACT_EMAIL_FROM),
    },
  },
} satisfies CloudflareConfig
