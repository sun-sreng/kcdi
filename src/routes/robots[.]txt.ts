import { createFileRoute } from "@tanstack/react-router"

// Same output as the Next.js app/robots.ts metadata route, with the origin
// taken from the request so it is right on any domain the Worker serves.
export const Route = createFileRoute("/robots.txt")({
  server: {
    handlers: {
      GET: ({ request }) => {
        const origin = new URL(request.url).origin

        return new Response(
          [
            "User-Agent: *",
            "",
            `Host: ${origin}`,
            `Sitemap: ${origin}/sitemap.xml`,
            "",
          ].join("\n"),
          { headers: { "Content-Type": "text/plain" } }
        )
      },
    },
  },
})
