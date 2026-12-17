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
