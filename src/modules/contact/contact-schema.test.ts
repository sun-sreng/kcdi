import { describe, expect, it } from "vitest"

import { contactSchema, contactSubmissionSchema } from "./contact-schema"

const valid = {
  name: "Ann",
  email: "ann@example.com",
  subject: "Hello",
  message: "A question about frames.",
}

/** The messages zod reports for one field, or [] if the input is valid. */
function errorsFor(input: Record<string, unknown>, field: string): string[] {
  const result = contactSchema.safeParse(input)
  if (result.success) return []
  return result.error.issues.filter((issue) => issue.path[0] === field).map((issue) => issue.message)
}

describe("contactSchema", () => {
  it("accepts a complete message and trims every field", () => {
    const result = contactSchema.parse({
      name: "  Ann  ",
      email: " ann@example.com ",
      subject: "\tHello\n",
      message: "  A question about frames.  ",
    })

    expect(result).toEqual(valid)
  })

  it("treats a whitespace-only field as missing", () => {
    expect(errorsFor({ ...valid, name: "   " }, "name")).toEqual(["Name is required"])
    expect(errorsFor({ ...valid, subject: "\n\t" }, "subject")).toEqual(["Subject is required"])
    expect(errorsFor({ ...valid, message: " " }, "message")).toEqual(["Message is required"])
  })

  it("asks for an email before checking its format", () => {
    expect(errorsFor({ ...valid, email: "  " }, "email")).toEqual(["Email is required"])
  })

  it("rejects a malformed email", () => {
    expect(errorsFor({ ...valid, email: "ann@" }, "email")).toEqual(["Enter a valid email address"])
    expect(errorsFor({ ...valid, email: "not an email" }, "email")).toEqual(["Enter a valid email address"])
  })

  it("limits field lengths after trimming", () => {
    expect(errorsFor({ ...valid, name: "a".repeat(100) }, "name")).toEqual([])
    expect(errorsFor({ ...valid, name: "a".repeat(101) }, "name")).toEqual(["Name must be at most 100 characters"])
    expect(errorsFor({ ...valid, subject: "a".repeat(201) }, "subject")).toEqual(["Subject must be at most 200 characters"])
    expect(errorsFor({ ...valid, message: "a".repeat(5000) }, "message")).toEqual([])
    expect(errorsFor({ ...valid, message: "a".repeat(5001) }, "message")).toEqual(["Message must be at most 5000 characters"])
    // Surrounding spaces don't count towards the limit.
    expect(errorsFor({ ...valid, message: `  ${"a".repeat(5000)}  ` }, "message")).toEqual([])
    expect(errorsFor({ ...valid, email: `${"a".repeat(243)}@example.com` }, "email")).toEqual(["Email must be at most 254 characters"])
  })

  it("keeps the honeypot optional and passes it through", () => {
    expect(contactSchema.safeParse(valid).success).toBe(true)
    expect(contactSchema.parse({ ...valid, website: "http://spam.example" }).website).toBe("http://spam.example")
  })
})

describe("contactSubmissionSchema", () => {
  it("requires a Turnstile token of at most 2048 characters", () => {
    expect(contactSubmissionSchema.safeParse(valid).success).toBe(false)
    expect(contactSubmissionSchema.safeParse({ ...valid, turnstileToken: "" }).success).toBe(false)
    expect(contactSubmissionSchema.safeParse({ ...valid, turnstileToken: "t".repeat(2049) }).success).toBe(false)
    expect(contactSubmissionSchema.safeParse({ ...valid, turnstileToken: "t".repeat(2048) }).success).toBe(true)
  })
})
