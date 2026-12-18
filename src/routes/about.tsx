import { createFileRoute } from "@tanstack/react-router"

import { SITE_TAGLINE } from "@/shared/site-config"
import { seo } from "@/shared/utils/seo"
import { AboutPage } from "@/modules/about/about-page"

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: seo({
      title: "About",
      description: SITE_TAGLINE,
    }),
  }),
  component: AboutPage,
})
