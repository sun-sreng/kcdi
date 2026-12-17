import { createFileRoute } from "@tanstack/react-router"

const routes = ["", "/about", "/contact", "/privacy", "/terms"]

// Rendered per request, like the Next.js version (`dynamic = "force-dynamic"`),
// so <lastmod> is the time of the request. The origin comes from the request.
export const Route = createFileRoute("/sitemap.xml")({
  server: {
    handlers: {
      GET: ({ request }) => {
        const origin = new URL(request.url).origin
        const lastModified = new Date().toISOString()
        const urls = routes.map(
          (route) =>
            `<url>\n<loc>${origin}${route}</loc>\n<lastmod>${lastModified}</lastmod>\n</url>`
        )
        const xml = [
          `<?xml version="1.0" encoding="UTF-8"?>`,
          `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">`,
          ...urls,
          `</urlset>`,
          "",
        ].join("\n")

        return new Response(xml, {
          headers: { "Content-Type": "application/xml" },
        })
      },
    },
  },
})
