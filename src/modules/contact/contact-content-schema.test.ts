import { describe, expect, it } from "vitest"

import { parseContactContent } from "./contact-content-schema"

const copy = {
  title: "Contact Us",
  intro: "Intro",
  channelsTitle: "Get in Touch",
  topicsTitle: "Topics",
  faqTitle: "FAQ",
  faqText: "FAQ text",
  faqButton: "View FAQ",
  communityTitle: "Community",
  communityText: "Community text",
  responseTimeTitle: "Response",
  responseTimeText: "24h",
}

const validRows = () => [
  { key: "contact.copy", value: copy },
  {
    key: "contact.channels",
    value: [
      { type: "email", label: "Email", value: "a@example.com", note: "note" },
      { type: "address", label: "Address", value: "Phnom Penh" },
    ],
  },
  {
    key: "contact.topics",
    value: [
      { title: "B", description: "second" },
      { title: "A", description: "first" },
    ],
  },
  {
    key: "contact.social",
    value: [
      { label: "Facebook", url: "https://facebook.com/x" },
      { label: "Instagram", url: "" },
    ],
  },
]

describe("parseContactContent", () => {
  it("parses valid rows", () => {
    const content = parseContactContent(validRows())
    expect(content.copy.title).toBe("Contact Us")
    expect(content.channels).toHaveLength(2)
    expect(content.social[1]).toEqual({ label: "Instagram", url: "" })
  })

  it("keeps list order as stored", () => {
    expect(parseContactContent(validRows()).topics.map((t) => t.title)).toEqual(["B", "A"])
  })

  it("ignores keys that belong to other pages", () => {
    expect(() => parseContactContent([...validRows(), { key: "about.copy", value: 1 }])).not.toThrow()
  })

  it("names a missing key", () => {
    const rows = validRows().filter((row) => row.key !== "contact.topics")
    expect(() => parseContactContent(rows)).toThrow(/contact\.topics: missing/)
  })

  it("rejects a value with the wrong shape", () => {
    const rows = validRows().map((row) => (row.key === "contact.channels" ? { ...row, value: [{ type: "fax", label: "Fax", value: "1" }] } : row))
    expect(() => parseContactContent(rows)).toThrow(/contact\.channels/)
  })

  it("rejects a social url that isn't http(s)", () => {
    const rows = validRows().map((row) => (row.key === "contact.social" ? { ...row, value: [{ label: "X", url: "javascript:alert(1)" }] } : row))
    expect(() => parseContactContent(rows)).toThrow(/contact\.social/)
  })
})
