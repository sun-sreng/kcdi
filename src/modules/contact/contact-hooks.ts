import { useRef, useState } from "react"
import { revalidateLogic, useForm } from "@tanstack/react-form"

import { CONTACT_SUBMIT_ERROR, CONTACT_TEXT_FIELDS, contactFieldId, INITIAL_CONTACT_FORM_VALUES } from "./contact-constants"
import { submitContactMessage } from "./contact-fn"
import { contactSchema } from "./contact-schema"

/** What the form shows under the button after a send attempt. */
export type ContactFormStatus = "idle" | "success" | "error"

/**
 * The contact form: TanStack Form state validated with the same schema the
 * server function uses. Errors appear on the first submit, then update live
 * as the visitor edits.
 */
export function useContactForm() {
  const [status, setStatus] = useState<ContactFormStatus>("idle")
  // A ref, not state, so a double-click in the same tick can't send twice.
  const sendingRef = useRef(false)

  const form = useForm({
    defaultValues: INITIAL_CONTACT_FORM_VALUES,
    validationLogic: revalidateLogic({ mode: "submit", modeAfterSubmission: "change" }),
    validators: { onDynamic: contactSchema },
    listeners: {
      // Editing again clears the last "sent" or "couldn't send" message.
      onChange: () => setStatus("idle"),
    },
    // Move focus to the first field that needs fixing, so keyboard and
    // screen reader users land on it (its error is linked via aria-describedby).
    onSubmitInvalid: ({ formApi }) => {
      const firstInvalid = CONTACT_TEXT_FIELDS.find((name) => (formApi.getFieldMeta(name)?.errors.length ?? 0) > 0)
      if (firstInvalid) document.getElementById(contactFieldId(firstInvalid))?.focus()
    },
    onSubmit: async ({ value, formApi }) => {
      if (sendingRef.current) return
      sendingRef.current = true
      setStatus("idle")
      try {
        await submitContactMessage({ data: value })
        formApi.reset()
        setStatus("success")
      } catch {
        // Keep what was typed so the visitor can try again.
        setStatus("error")
      } finally {
        sendingRef.current = false
      }
    },
  })

  return { form, status, submitError: CONTACT_SUBMIT_ERROR }
}
