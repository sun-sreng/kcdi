import { useEffect, useRef, useState } from "react"
import { revalidateLogic, useForm } from "@tanstack/react-form"
import { useResolvedTheme } from "@gmana/ui/hooks/use-resolved-theme"

import { loadTurnstile, type TurnstileApi, turnstileSiteKey } from "@/infrastructure/turnstile"

import {
  CONTACT_SUBMIT_ERROR,
  CONTACT_TEXT_FIELDS,
  CONTACT_TURNSTILE_ACTION,
  CONTACT_VERIFY_ERROR,
  CONTACT_VERIFY_LOAD_ERROR,
  contactFieldId,
  INITIAL_CONTACT_FORM_VALUES,
} from "./contact-constants"
import { submitContactMessage } from "./contact-fn"
import { contactSchema } from "./contact-schema"

/** What the form shows under the button after a send attempt. */
export type ContactFormStatus = "idle" | "success" | "error"

/**
 * The contact form's Turnstile widget, drawn inside the element given `containerRef`.
 * Tokens work once, so call `reset` after every send attempt to get a new one.
 */
function useContactTurnstile() {
  const containerRef = useRef<HTMLDivElement>(null)
  const widgetRef = useRef<{ api: TurnstileApi; id: string } | null>(null)
  const tokenRef = useRef("")
  const [loadFailed, setLoadFailed] = useState(false)
  const theme = useResolvedTheme()

  useEffect(() => {
    let cancelled = false
    const clearToken = () => {
      tokenRef.current = ""
    }

    async function renderWidget() {
      try {
        if (!turnstileSiteKey) throw new Error("VITE_TURNSTILE_SITE_KEY was not set for this build")
        const api = await loadTurnstile()
        if (cancelled || !containerRef.current) return
        const id = api.render(containerRef.current, {
          sitekey: turnstileSiteKey,
          action: CONTACT_TURNSTILE_ACTION,
          theme: theme === "dark" ? "dark" : "light",
          size: "flexible",
          callback: (token) => {
            tokenRef.current = token
          },
          "expired-callback": clearToken,
          "error-callback": clearToken,
        })
        if (!id) throw new Error("Turnstile didn't render")
        widgetRef.current = { api, id }
        setLoadFailed(false)
      } catch (error) {
        console.error(error)
        if (!cancelled) setLoadFailed(true)
      }
    }
    void renderWidget()

    return () => {
      cancelled = true
      clearToken()
      widgetRef.current?.api.remove(widgetRef.current.id)
      widgetRef.current = null
    }
  }, [theme])

  const reset = () => {
    tokenRef.current = ""
    widgetRef.current?.api.reset(widgetRef.current.id)
  }

  return { containerRef, loadFailed, getToken: () => tokenRef.current, reset }
}

/**
 * The contact form: TanStack Form state validated with the same schema the
 * server function uses. Errors appear on the first submit, then update live
 * as the visitor edits.
 */
export function useContactForm() {
  const [status, setStatus] = useState<ContactFormStatus>("idle")
  const [submitError, setSubmitError] = useState(CONTACT_SUBMIT_ERROR)
  const turnstile = useContactTurnstile()
  // A ref, not state, so a double-click in the same tick can't send twice.
  const sendingRef = useRef(false)

  const fail = (message: string) => {
    setSubmitError(message)
    setStatus("error")
  }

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
      const turnstileToken = turnstile.getToken()
      if (!turnstileToken) {
        fail(turnstile.loadFailed ? CONTACT_VERIFY_LOAD_ERROR : CONTACT_VERIFY_ERROR)
        return
      }
      sendingRef.current = true
      setStatus("idle")
      try {
        const result = await submitContactMessage({ data: { ...value, turnstileToken } })
        if (!result.ok) {
          fail(result.error)
          return
        }
        formApi.reset()
        setStatus("success")
      } catch {
        // Keep what was typed so the visitor can try again.
        fail(CONTACT_SUBMIT_ERROR)
      } finally {
        turnstile.reset()
        sendingRef.current = false
      }
    },
  })

  return { form, status, submitError, turnstileRef: turnstile.containerRef }
}
