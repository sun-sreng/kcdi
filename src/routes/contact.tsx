import { createFileRoute } from "@tanstack/react-router"

import { seo } from "@/shared/utils/seo"
import { fetchContactContent } from "@/modules/contact/contact-fn"
import { ContactPage } from "@/modules/contact/contact-page"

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
