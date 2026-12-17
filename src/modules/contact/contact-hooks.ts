import { useRef, useState } from "react"

import { CONTACT_SUBMIT_ERROR, INITIAL_CONTACT_FORM_VALUES } from "./contact-constants"
import { submitContactMessage } from "./contact-fn"
import { contactSchema } from "./contact-schema"
import type { ContactFormValues } from "./contact-type"

export type ContactFormStatus = "idle" | "submitting" | "success" | "error"

/** Form state for the contact form: values, sending status and the error to show. */
export function useContactForm() {
  const [values, setValues] = useState<ContactFormValues>(INITIAL_CONTACT_FORM_VALUES)
  const [status, setStatus] = useState<ContactFormStatus>("idle")
  const [error, setError] = useState<string | null>(null)
  // A ref, not state, so a double-click in the same tick can't send twice.
  const submittingRef = useRef(false)

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setValues((current) => ({ ...current, [name]: value }))
    if (status === "success" || status === "error") {
      setStatus("idle")
      setError(null)
    }
  }

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    if (submittingRef.current) return

    const parsed = contactSchema.safeParse(values)
    if (!parsed.success) {
      setError(parsed.error.issues[0]?.message ?? CONTACT_SUBMIT_ERROR)
      setStatus("error")
      return
    }

    submittingRef.current = true
    setStatus("submitting")
    setError(null)
    try {
      await submitContactMessage({ data: values })
      setValues(INITIAL_CONTACT_FORM_VALUES)
      setStatus("success")
    } catch {
      setError(CONTACT_SUBMIT_ERROR)
      setStatus("error")
    } finally {
      submittingRef.current = false
    }
  }

  return { values, status, error, handleChange, handleSubmit }
}
