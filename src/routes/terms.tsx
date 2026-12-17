import { createFileRoute } from "@tanstack/react-router"

import { seo } from "@/shared/utils/seo"
import { TermsPage } from "@/modules/legal/terms-page"

export const Route = createFileRoute("/terms")({
  head: () => ({
    meta: seo({
      title: "Terms of Service",
      description: "Khmer Can Do It - Terms of Service",
    }),
  }),
  component: TermsPage,
})
