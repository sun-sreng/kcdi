import { createFileRoute } from "@tanstack/react-router"

import { seo } from "@/shared/utils/seo"
import { AboutPage } from "@/modules/about/about-page"

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: seo({
      title: "About",
      description: "Khmer Can Do It - Empowering Cambodian creativity through personalized profile frames",
    }),
  }),
  component: AboutPage,
})
