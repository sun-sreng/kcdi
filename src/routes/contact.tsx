import { createFileRoute } from "@tanstack/react-router"

import { seo } from "@/shared/utils/seo"
import { ContactPage, fetchContactContent } from "@/modules/contact"

export const Route = createFileRoute("/contact")({
  loader: () => fetchContactContent(),
  head: () => ({
    meta: seo({
      title: "Contact",
      description: "Khmer Can Do It - Contact us for any questions or feedback",
    }),
  }),
  component: ContactRoute,
})

function ContactRoute() {
  return <ContactPage content={Route.useLoaderData()} />
}
