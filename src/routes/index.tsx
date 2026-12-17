import { createFileRoute } from "@tanstack/react-router"

import { seo } from "@/shared/utils/seo"
import { ProfileFrameEditor } from "@/modules/frame-editor/frame-editor-page"

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      ...seo({
        description: "Khmer can do it, from Cambodia, create your frame, your story",
        keywords: ["Khmer can do it", "Khmer", "Cambodia", "Frame", "Story", "KCDI"],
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
