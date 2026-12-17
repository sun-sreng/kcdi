import { PropsWithChildren } from "react"
import { createRootRoute, HeadContent, Scripts } from "@tanstack/react-router"

import { googleTagManagerScript } from "@/infrastructure/google-tag-manager"
import { getSiteOrigin } from "@/infrastructure/site-origin"
import { SiteFooter } from "@/shared/components/layout/site-footer"
import { SiteHeader } from "@/shared/components/layout/site-header"
import { ThemeProvider } from "@/shared/components/theme-provider"
import { seo } from "@/shared/utils/seo"
import appCss from "@/styles/globals.css?url"

const gtmId = import.meta.env.VITE_GOOGLE_TAG_MANAGER_ID

// The share images and icons were Next.js file conventions
// (app/opengraph-image.png, app/twitter-image.png, app/icon.png,
// app/apple-icon.png). They now live in public/ and are declared here.
export const Route = createRootRoute({
  loader: () => ({ origin: getSiteOrigin() }),
  head: ({ loaderData }) => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      ...seo({}),
      { name: "robots", content: "index, follow" },
      {
        property: "og:image",
        content: `${loaderData?.origin}/opengraph-image.png`,
      },
      { property: "og:image:type", content: "image/png" },
      { property: "og:image:width", content: "1917" },
      { property: "og:image:height", content: "693" },
      { name: "twitter:card", content: "summary_large_image" },
      {
        name: "twitter:image",
        content: `${loaderData?.origin}/twitter-image.png`,
      },
      { name: "twitter:image:type", content: "image/png" },
      { name: "twitter:image:width", content: "1917" },
      { name: "twitter:image:height", content: "693" },
    ],
    links: [
      { rel: "stylesheet", href: appCss },
      { rel: "icon", href: "/icon.png", type: "image/png", sizes: "512x215" },
      {
        rel: "apple-touch-icon",
        href: "/apple-icon.png",
        type: "image/png",
        sizes: "512x215",
      },
    ],
    scripts: gtmId ? [{ children: googleTagManagerScript(gtmId) }] : [],
  }),
  shellComponent: RootDocument,
})

function RootDocument({ children }: PropsWithChildren) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <HeadContent />
      </head>
      <body className="bg-background text-foreground antialiased">
        <ThemeProvider>
          <SiteHeader />
          <main className="min-h-screen py-14">{children}</main>
          <SiteFooter />
        </ThemeProvider>
        <Scripts />
      </body>
    </html>
  )
}
