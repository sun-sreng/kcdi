import type { ContactMessage } from "./contact-type"

/** A contact-form notification, in the shape `SendEmail.send()` takes. */
export interface ContactNotificationEmail {
  from: { email: string; name: string }
  to: string
  replyTo: { email: string; name: string }
  subject: string
  text: string
  html: string
}

const HTML_ESCAPES: Record<string, string> = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }

/** Makes user input safe to put in HTML text or attribute values. */
export function escapeHtml(value: string): string {
  return value.replace(/[&<>"']/g, (char) => HTML_ESCAPES[char])
}

/** Collapses line breaks so a value fits on one header line (Subject, display names). */
export function toHeaderValue(value: string): string {
  return value.replace(/[\r\n]+/g, " ").trim()
}

/**
 * Builds the email that tells the site owner about a new contact message.
 * Replying to it answers the person who sent the message.
 */
export function buildContactNotificationEmail(message: ContactMessage, { from, to }: { from: string; to: string }): ContactNotificationEmail {
  const name = toHeaderValue(message.name)
  const subject = toHeaderValue(message.subject)

  const text = [`New message from the contact form`, ``, `Name: ${name}`, `Email: ${message.email}`, `Subject: ${subject}`, ``, message.message].join("\n")

  const html = `<!DOCTYPE html>
<html>
  <body style="font-family: system-ui, sans-serif; line-height: 1.5; color: #111;">
    <h2 style="margin: 0 0 16px;">New message from the contact form</h2>
    <table style="border-collapse: collapse; margin-bottom: 16px;">
      <tr><td style="padding: 2px 12px 2px 0; color: #555;">Name</td><td>${escapeHtml(name)}</td></tr>
      <tr><td style="padding: 2px 12px 2px 0; color: #555;">Email</td><td><a href="mailto:${escapeHtml(message.email)}">${escapeHtml(message.email)}</a></td></tr>
      <tr><td style="padding: 2px 12px 2px 0; color: #555;">Subject</td><td>${escapeHtml(subject)}</td></tr>
    </table>
    <div style="white-space: pre-wrap; border-left: 3px solid #ddd; padding-left: 12px;">${escapeHtml(message.message)}</div>
  </body>
</html>`

  return {
    from: { email: from, name: "KCDI Contact Form" },
    to,
    replyTo: { email: message.email, name },
    subject: `[Contact] ${subject}`,
    text,
    html,
  }
}
