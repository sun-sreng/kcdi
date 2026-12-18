import { PropsWithChildren } from "react"
import { createRootRoute, HeadContent, Scripts } from "@tanstack/react-router"

import { googleTagManagerScript } from "@/infrastructure/google-tag-manager"
import { getSiteOrigin } from "@/infrastructure/site-origin"
import { SiteFooter } from "@/shared/components/layout/site-footer"
import { SiteHeader } from "@/shared/components/layout/site-header"
import { ThemeScript } from "@/shared/components/theme"
import { seo } from "@/shared/utils/seo"
import appCss from "@/styles/globals.css?url"

const gtmId = import.meta.env.VITE_GOOGLE_TAG_MANAGER_ID

/** Pixel size of public/opengraph-image.png and public/twitter-image.png. */
const SOCIAL_IMAGE_SIZE = { width: 1917, height: 693 }
/** Pixel size of public/icon.png and public/apple-icon.png. */
const ICON_SIZE = "512x215"

/**
 * The image tags for one network's link preview. Open Graph tags use the
 * `property` attribute and Twitter tags use `name`, as each spec requires.
 */
function socialImageMeta(prefix: "og" | "twitter", url: string) {
  const attribute = prefix === "og" ? "property" : "name"
  return [
    { [attribute]: `${prefix}:image`, content: url },
    { [attribute]: `${prefix}:image:type`, content: "image/png" },
    { [attribute]: `${prefix}:image:width`, content: String(SOCIAL_IMAGE_SIZE.width) },
    { [attribute]: `${prefix}:image:height`, content: String(SOCIAL_IMAGE_SIZE.height) },
  ]
}

export const Route = createRootRoute({
  loader: () => ({ origin: getSiteOrigin() }),
  head: ({ loaderData }) => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      ...seo({}),
      { name: "robots", content: "index, follow" },
      ...socialImageMeta("og", `${loaderData?.origin}/opengraph-image.png`),
      { name: "twitter:card", content: "summary_large_image" },
      ...socialImageMeta("twitter", `${loaderData?.origin}/twitter-image.png`),
    ],
    links: [
      { rel: "stylesheet", href: appCss },
      { rel: "icon", href: "/icon.png", type: "image/png", sizes: ICON_SIZE },
      { rel: "apple-touch-icon", href: "/apple-icon.png", type: "image/png", sizes: ICON_SIZE },
    ],
    scripts: gtmId ? [{ children: googleTagManagerScript(gtmId) }] : [],
  }),
  shellComponent: RootDocument,
})

function RootDocument({ children }: PropsWithChildren) {
  return (
    <html lang="en" data-theme="system" suppressHydrationWarning>
      <head>
        <HeadContent />
      </head>
      <body className="bg-background text-foreground antialiased">
        <ThemeScript />
        <SiteHeader />
        <main className="min-h-screen py-5">{children}</main>
        <SiteFooter />
        <Scripts />
      </body>
    </html>
  )
}
