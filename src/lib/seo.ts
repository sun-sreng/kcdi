const SITE_NAME = "KCDI"

interface SeoOptions {
  /** Page title; rendered as "<title> | KCDI". Omit for the bare site name. */
  title?: string
  description?: string
  keywords?: string[]
}

/**
 * Meta tags for a route's head(). Mirrors what Next.js derived from the
 * `metadata` export: the "%s | KCDI" title template, plus Open Graph and
 * Twitter title/description copied from the page title and description.
 */
export function seo({ title, description, keywords }: SeoOptions) {
  const fullTitle = title ? `${title} | ${SITE_NAME}` : SITE_NAME

  return [
    { title: fullTitle },
    { property: "og:title", content: fullTitle },
    { name: "twitter:title", content: fullTitle },
    ...(description
      ? [
          { name: "description", content: description },
          { property: "og:description", content: description },
          { name: "twitter:description", content: description },
        ]
      : []),
    ...(keywords ? [{ name: "keywords", content: keywords.join(",") }] : []),
  ]
}
