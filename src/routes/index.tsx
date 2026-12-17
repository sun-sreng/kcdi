import { createFileRoute } from "@tanstack/react-router"

import { seo } from "@/lib/seo"
import { ProfileFrameEditor } from "@/components/profile-frame-editor"

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      ...seo({
        description:
          "Khmer can do it, from Cambodia, create your frame, your story",
        keywords: [
          "Khmer can do it",
          "Khmer",
          "Cambodia",
          "Frame",
          "Story",
          "KCDI",
        ],
      }),
      { property: "og:type", content: "website" },
    ],
  }),
  component: Home,
})

function Home() {
  return (
    <>
      <ProfileFrameEditor />
    </>
  )
}
