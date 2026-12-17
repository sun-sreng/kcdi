import { describe, expect, it } from "vitest"

import { buildContactNotificationEmail, escapeHtml, toHeaderValue } from "./contact-email"

const message = {
  name: "Ann",
  email: "ann@example.com",
  subject: "Hello",
  message: "A question about frames.",
}
const addresses = { from: "contact@example.org", to: "owner@example.org" }

describe("buildContactNotificationEmail", () => {
  it("sends to the owner and replies to the sender", () => {
    const email = buildContactNotificationEmail(message, addresses)

    expect(email.from).toEqual({ email: "contact@example.org", name: "KCDI Contact Form" })
    expect(email.to).toBe("owner@example.org")
    expect(email.replyTo).toEqual({ email: "ann@example.com", name: "Ann" })
    expect(email.subject).toBe("[Contact] Hello")
  })

  it("puts every field in both the text and HTML bodies", () => {
    const email = buildContactNotificationEmail(message, addresses)

    for (const value of ["Ann", "ann@example.com", "Hello", "A question about frames."]) {
      expect(email.text).toContain(value)
      expect(email.html).toContain(value)
    }
  })

  it("escapes HTML the sender typed", () => {
    const email = buildContactNotificationEmail({ ...message, name: "<b>Ann</b>", message: `<script>alert("x")</script>` }, addresses)

    expect(email.html).not.toContain("<script>")
    expect(email.html).toContain("&lt;script&gt;alert(&quot;x&quot;)&lt;/script&gt;")
    expect(email.html).toContain("&lt;b&gt;Ann&lt;/b&gt;")
    expect(email.text).toContain(`<script>alert("x")</script>`)
  })

  it("keeps line breaks out of the subject and display name", () => {
    const email = buildContactNotificationEmail({ ...message, name: "Ann\r\nBcc: x@evil.test", subject: "Hi\nthere" }, addresses)

    expect(email.subject).toBe("[Contact] Hi there")
    expect(email.replyTo.name).toBe("Ann Bcc: x@evil.test")
  })
})

describe("escapeHtml", () => {
  it("escapes the five HTML-special characters", () => {
    expect(escapeHtml(`&<>"'`)).toBe("&amp;&lt;&gt;&quot;&#39;")
  })
})

describe("toHeaderValue", () => {
  it("joins lines with a single space and trims", () => {
    expect(toHeaderValue(" a\r\n\r\nb\n ")).toBe("a b")
  })
})
