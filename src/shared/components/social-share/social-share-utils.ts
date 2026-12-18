import type { ShareLinkPlatform } from "./social-share-type"

interface ShareUrlParams {
  url: string
  title: string
}

/** The platform's share page for `url`, prefilled with `title` where the platform accepts one. */
export function buildShareUrl(platform: ShareLinkPlatform, { url, title }: ShareUrlParams): string {
  const encodedUrl = encodeURIComponent(url)
  const encodedTitle = encodeURIComponent(title)

  switch (platform) {
    case "facebook":
      return `https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}`
    case "x":
      return `https://x.com/intent/post?url=${encodedUrl}&text=${encodedTitle}`
    case "linkedin":
      return `https://www.linkedin.com/sharing/share-offsite/?url=${encodedUrl}`
    case "telegram":
      return `https://t.me/share/url?url=${encodedUrl}&text=${encodedTitle}`
  }
}

/** Opens a share page in a small popup that can't reach back into this page. */
export function openSharePopup(shareUrl: string): void {
  window.open(shareUrl, "share-dialog", "popup,width=600,height=500,noopener,noreferrer")
}

export function canUseShareSheet(): boolean {
  return typeof navigator.share === "function"
}

/** The visitor closed the share sheet without sharing: not an error. */
export function isShareCancelled(error: unknown): boolean {
  return error instanceof Error && error.name === "AbortError"
}
