import { useHydrated } from "@tanstack/react-router"
import { Send } from "lucide-react"

import { Button } from "@/shared/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/shared/components/ui/card"
import { Field, FieldError, FieldLabel } from "@/shared/components/ui/field"
import { Input } from "@/shared/components/ui/input"
import { Textarea } from "@/shared/components/ui/textarea"

import { useContactForm } from "./contact-hooks"

type ContactForm = ReturnType<typeof useContactForm>["form"]
type TextFieldName = "name" | "email" | "subject" | "message"

interface TextFieldProps {
  form: ContactForm
  name: TextFieldName
  label: string
  placeholder: string
  type?: "text" | "email"
  multiline?: boolean
}

/** One labelled field with its own error, shown after the first send attempt. */
function TextField({ form, name, label, placeholder, type = "text", multiline = false }: TextFieldProps) {
  return (
    <form.Field name={name}>
      {(field) => {
        const isInvalid = field.state.meta.isTouched && !field.state.meta.isValid
        const errorId = `${name}-error`
        const controlProps = {
          id: name,
          name,
          placeholder,
          value: field.state.value ?? "",
          onBlur: field.handleBlur,
          required: true,
          "aria-invalid": isInvalid,
          "aria-describedby": isInvalid ? errorId : undefined,
        }

        return (
          <Field data-invalid={isInvalid} className="gap-2">
            <FieldLabel htmlFor={name}>{label}</FieldLabel>
            {multiline ? (
              <Textarea {...controlProps} rows={6} onChange={(e) => field.handleChange(e.target.value)} />
            ) : (
              <Input {...controlProps} type={type} onChange={(e) => field.handleChange(e.target.value)} />
            )}
            {isInvalid && <FieldError id={errorId} errors={field.state.meta.errors} />}
          </Field>
        )
      }}
    </form.Field>
  )
}

export function ContactForm() {
  const { form, status, submitError } = useContactForm()
  // Until React has hydrated, a click would do a native submit that stores nothing.
  // Keeping the button disabled also blocks Enter-key submits from the fields.
  const hydrated = useHydrated()

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-2xl">
          <Send className="h-6 w-6 text-primary" />
          Send us a Message
        </CardTitle>
      </CardHeader>
      <CardContent>
        {/* method="post" so a native submit can never put the visitor's details in the URL. */}
        <form
          method="post"
          onSubmit={(e) => {
            e.preventDefault()
            void form.handleSubmit()
          }}
          className="space-y-6"
        >
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <TextField form={form} name="name" label="Name" placeholder="Your name" />
            <TextField form={form} name="email" label="Email" type="email" placeholder="your.email@example.com" />
          </div>

          <TextField form={form} name="subject" label="Subject" placeholder="What is this about?" />
          <TextField form={form} name="message" label="Message" placeholder="Tell us more about your inquiry..." multiline />

          {/* Honeypot: hidden from people and assistive tech; bots fill it in. */}
          <form.Field name="website">
            {(field) => (
              <input
                name="website"
                type="text"
                value={field.state.value ?? ""}
                onChange={(e) => field.handleChange(e.target.value)}
                tabIndex={-1}
                autoComplete="off"
                aria-hidden="true"
                className="hidden"
              />
            )}
          </form.Field>

          <form.Subscribe selector={(state) => state.isSubmitting}>
            {(isSubmitting) => (
              <Button type="submit" className="w-full bg-primary hover:bg-primary/90" disabled={!hydrated || isSubmitting}>
                <Send className="mr-2 h-4 w-4" />
                {isSubmitting ? "Sending…" : "Send Message"}
              </Button>
            )}
          </form.Subscribe>

          {/* Always rendered, so screen readers announce the text when it appears. */}
          <p role="status" aria-live="polite" className="text-center text-sm text-primary empty:hidden">
            {status === "success" ? "Thanks, your message was sent." : ""}
          </p>
          {status === "error" && (
            <p role="alert" className="text-center text-sm text-destructive">
              {submitError}
            </p>
          )}
        </form>
      </CardContent>
    </Card>
  )
}
