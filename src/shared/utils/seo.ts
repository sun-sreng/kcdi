import { SITE_NAME } from "@/shared/site-config"

interface SeoOptions {
  title?: string
  description?: string
  keywords?: string[]
}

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
