import { useCallback, useEffect, useRef, useState } from "react"

import { COPY_LINK_STATUS_DURATION_MS } from "./social-share-constants"
import type { CopyLinkStatus, SharePlatform } from "./social-share-type"
import { buildShareUrl, canUseShareSheet, isShareCancelled, openSharePopup } from "./social-share-utils"

interface UseSocialShareOptions {
  url?: string
  title: string
  description: string
  onShare?: (platform: SharePlatform) => void
  onError?: (platform: SharePlatform, error: unknown) => void
}

export function useSocialShare({ url, title, description, onShare, onError }: UseSocialShareOptions) {
  const { copyLinkStatus, copyLink } = useCopyLink()

  const share = useCallback(
    async (platform: SharePlatform) => {
      // Read at click time, so a footer that outlives a navigation shares the current page.
      const pageUrl = url ?? window.location.href

      try {
        if (platform !== "native") {
          openSharePopup(buildShareUrl(platform, { url: pageUrl, title }))
        } else if (canUseShareSheet()) {
          await navigator.share({ title, text: description, url: pageUrl })
        } else {
          // Most desktop browsers have no share sheet: copy the link instead.
          await copyLink(pageUrl)
        }
        onShare?.(platform)
      } catch (error) {
        if (!isShareCancelled(error)) onError?.(platform, error)
      }
    },
    [url, title, description, onShare, onError, copyLink]
  )

  return { share, copyLinkStatus }
}

/** Copies a link and reports the result for a short while, then goes back to "idle". */
function useCopyLink() {
  const [copyLinkStatus, setCopyLinkStatus] = useState<CopyLinkStatus>("idle")
  const resetTimer = useRef<ReturnType<typeof setTimeout>>(undefined)

  useEffect(() => () => clearTimeout(resetTimer.current), [])

  const showCopyLinkStatus = useCallback((status: CopyLinkStatus) => {
    setCopyLinkStatus(status)
    clearTimeout(resetTimer.current)
    resetTimer.current = setTimeout(() => setCopyLinkStatus("idle"), COPY_LINK_STATUS_DURATION_MS)
  }, [])

  /** Rejects when clipboard access is denied (permissions, insecure origin), after showing "failed". */
  const copyLink = useCallback(
    async (link: string) => {
      try {
        await navigator.clipboard.writeText(link)
      } catch (error) {
        showCopyLinkStatus("failed")
        throw error
      }
      showCopyLinkStatus("copied")
    },
    [showCopyLinkStatus]
  )

  return { copyLinkStatus, copyLink }
}
