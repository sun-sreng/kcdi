import { createFileRoute } from "@tanstack/react-router"

import { baseUrl } from "@/lib/base-url"

// Same output as the Next.js app/robots.ts metadata route.
export const Route = createFileRoute("/robots.txt")({
  server: {
    handlers: {
      GET: () =>
        new Response(
          [
            "User-Agent: *",
            "",
            `Host: ${baseUrl}`,
            `Sitemap: ${baseUrl}/sitemap.xml`,
            "",
          ].join("\n"),
          { headers: { "Content-Type": "text/plain" } }
        ),
    },
  },
})
