import { z } from "zod"

/** The /contact page's text and lists, each stored under its own key in site_settings. */
export const contactCopySchema = z.object({
  title: z.string(),
  intro: z.string(),
  channelsTitle: z.string(),
  topicsTitle: z.string(),
  faqTitle: z.string(),
  faqText: z.string(),
  faqButton: z.string(),
  communityTitle: z.string(),
  communityText: z.string(),
  responseTimeTitle: z.string(),
  responseTimeText: z.string(),
})

export const contactChannelSchema = z.object({
  type: z.enum(["email", "phone", "address"]),
  label: z.string(),
  value: z.string(),
  note: z.string().optional(),
})

export const contactTopicSchema = z.object({
  title: z.string(),
  description: z.string(),
})

/** An empty url means the link isn't set yet: the button shows without a link. */
export const contactSocialLinkSchema = z.object({
  label: z.string(),
  url: z.union([z.literal(""), z.url({ protocol: /^https?$/ })]),
})

/** site_settings key → the schema its value must match. */
export const CONTACT_CONTENT_KEYS = {
  copy: { key: "contact.copy", schema: contactCopySchema },
  channels: { key: "contact.channels", schema: z.array(contactChannelSchema) },
  topics: { key: "contact.topics", schema: z.array(contactTopicSchema) },
  social: { key: "contact.social", schema: z.array(contactSocialLinkSchema) },
} as const

export type ContactContent = {
  [K in keyof typeof CONTACT_CONTENT_KEYS]: z.output<(typeof CONTACT_CONTENT_KEYS)[K]["schema"]>
}
export type ContactChannel = z.output<typeof contactChannelSchema>

/**
 * Builds the page content from site_settings rows. Throws an error naming
 * every key that is missing or doesn't match its schema.
 */
export function parseContactContent(rows: ReadonlyArray<{ key: string; value: unknown }>): ContactContent {
  const values = new Map(rows.map((row) => [row.key, row.value]))
  const problems: string[] = []
  const content: Partial<Record<keyof ContactContent, unknown>> = {}

  for (const [name, { key, schema }] of Object.entries(CONTACT_CONTENT_KEYS) as [keyof ContactContent, (typeof CONTACT_CONTENT_KEYS)[keyof ContactContent]][]) {
    if (!values.has(key)) {
      problems.push(`${key}: missing`)
      continue
    }
    const result = schema.safeParse(values.get(key))
    if (result.success) content[name] = result.data
    else problems.push(`${key}: ${z.prettifyError(result.error).replaceAll("\n", " ")}`)
  }

  if (problems.length > 0) throw new Error(`Invalid contact page content in site_settings: ${problems.join("; ")}`)
  return content as ContactContent
}
