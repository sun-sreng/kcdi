import { describe, expect, it } from "vitest"

import { buildShareUrl } from "./social-share-utils"

const params = {
  url: "https://kcdi.example/frames?id=1&ref=a b",
  title: "KCDI & you",
  description: "Not part of any share URL",
}
const url = encodeURIComponent(params.url)
const title = encodeURIComponent(params.title)

describe("buildShareUrl", () => {
  it("builds each platform's share link with the page URL encoded", () => {
    expect(buildShareUrl("facebook", params)).toBe(`https://www.facebook.com/sharer/sharer.php?u=${url}`)
    expect(buildShareUrl("linkedin", params)).toBe(`https://www.linkedin.com/sharing/share-offsite/?url=${url}`)
  })

  it("adds the encoded title where the platform supports it", () => {
    expect(buildShareUrl("twitter", params)).toBe(`https://twitter.com/intent/tweet?url=${url}&text=${title}`)
    expect(buildShareUrl("telegram", params)).toBe(`https://telegram.me/share/url?url=${url}&text=${title}`)
  })

  it("keeps query characters from leaking into the share link", () => {
    const link = new URL(buildShareUrl("twitter", params))
    expect(link.searchParams.get("url")).toBe(params.url)
    expect(link.searchParams.get("text")).toBe(params.title)
  })

  it("returns no link for the native share sheet", () => {
    expect(buildShareUrl("native", params)).toBe("")
  })
})
