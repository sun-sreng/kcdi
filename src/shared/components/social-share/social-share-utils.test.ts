import { describe, expect, it } from "vitest"

import { buildShareUrl } from "./social-share-utils"

const params = {
  url: "https://kcdi.example/frames?id=1&ref=a b",
  title: "KCDI & you",
}
const url = encodeURIComponent(params.url)
const title = encodeURIComponent(params.title)

describe("buildShareUrl", () => {
  it("builds each platform's share URL with the page URL encoded", () => {
    expect(buildShareUrl("facebook", params)).toBe(`https://www.facebook.com/sharer/sharer.php?u=${url}`)
    expect(buildShareUrl("linkedin", params)).toBe(`https://www.linkedin.com/sharing/share-offsite/?url=${url}`)
  })

  it("adds the encoded title where the platform supports it", () => {
    expect(buildShareUrl("x", params)).toBe(`https://x.com/intent/post?url=${url}&text=${title}`)
    expect(buildShareUrl("telegram", params)).toBe(`https://t.me/share/url?url=${url}&text=${title}`)
  })

  it("keeps query characters from leaking into the share URL", () => {
    for (const platform of ["x", "telegram"] as const) {
      const shareUrl = new URL(buildShareUrl(platform, params))
      expect(shareUrl.searchParams.get("url")).toBe(params.url)
      expect(shareUrl.searchParams.get("text")).toBe(params.title)
    }
  })
})
