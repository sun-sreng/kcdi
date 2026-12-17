import { createFileRoute } from "@tanstack/react-router"

import { seo } from "@/shared/utils/seo"
import { PrivacyPage } from "@/modules/legal"

export const Route = createFileRoute("/privacy")({
  head: () => ({
    meta: seo({
      title: "Privacy Policy",
      description: "Khmer Can Do It - Privacy Policy",
    }),
  }),
  component: PrivacyPage,
})
