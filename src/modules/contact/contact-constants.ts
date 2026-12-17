import type { ContactFormValues } from "./contact-type"

export const INITIAL_CONTACT_FORM_VALUES: ContactFormValues = {
  name: "",
  email: "",
  subject: "",
  message: "",
  website: "",
}

/** Shown when a message can't be stored. The real error is only logged on the server. */
export const CONTACT_SUBMIT_ERROR = "Couldn't send your message, please try again."

/** The visible fields, in the order they appear on the page. */
export const CONTACT_TEXT_FIELDS = ["name", "email", "subject", "message"] as const
export type ContactTextField = (typeof CONTACT_TEXT_FIELDS)[number]

/** DOM id of a field's control. Prefixed so it can't clash with other ids on the page. */
export const contactFieldId = (name: ContactTextField) => `contact-${name}`
