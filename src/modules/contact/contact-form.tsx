import { useHydrated } from "@tanstack/react-router"
import { Send } from "lucide-react"

import { Button } from "@/shared/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/shared/components/ui/card"
import { Input } from "@/shared/components/ui/input"
import { Label } from "@/shared/components/ui/label"
import { Textarea } from "@/shared/components/ui/textarea"

import { useContactForm } from "./contact-hooks"

export function ContactForm() {
  const { values: formData, status, error, handleChange, handleSubmit } = useContactForm()
  const isSubmitting = status === "submitting"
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
        <form method="post" onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="name">Name</Label>
              <Input id="name" name="name" type="text" placeholder="Your name" value={formData.name} onChange={handleChange} required />
            </div>
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input id="email" name="email" type="email" placeholder="your.email@example.com" value={formData.email} onChange={handleChange} required />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="subject">Subject</Label>
            <Input id="subject" name="subject" type="text" placeholder="What is this about?" value={formData.subject} onChange={handleChange} required />
          </div>

          <div className="space-y-2">
            <Label htmlFor="message">Message</Label>
            <Textarea id="message" name="message" placeholder="Tell us more about your inquiry..." rows={6} value={formData.message} onChange={handleChange} required />
          </div>

          {/* Honeypot: hidden from people and assistive tech; bots fill it in. */}
          <input name="website" type="text" value={formData.website} onChange={handleChange} tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />

          <Button type="submit" className="w-full bg-primary hover:bg-primary/90" disabled={!hydrated || isSubmitting}>
            <Send className="mr-2 h-4 w-4" />
            {isSubmitting ? "Sending…" : "Send Message"}
          </Button>

          {/* Always rendered, so screen readers announce the text when it appears. */}
          <p role="status" aria-live="polite" className="text-center text-sm text-primary empty:hidden">
            {status === "success" ? "Thanks, your message was sent." : ""}
          </p>
          {status === "error" && error && (
            <p role="alert" className="text-center text-sm text-destructive">
              {error}
            </p>
          )}
        </form>
      </CardContent>
    </Card>
  )
}
