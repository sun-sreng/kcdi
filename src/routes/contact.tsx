import { createFileRoute } from "@tanstack/react-router"

import { seo } from "@/shared/utils/seo"
import { ContactPage } from "@/modules/contact"

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: seo({
      title: "Contact",
      description: "Khmer Can Do It - Contact us for any questions or feedback",
    }),
  }),
  component: ContactPage,
})
