import { TooltipProvider } from "@gmana/ui/components/tooltip"
import { cn } from "cn"

import { ShareButton } from "./social-share-button"
import { COPY_LINK_STATUS_CONTENT, DEFAULT_SHARE_PLATFORMS, SHARE_PLATFORM_CONFIGS } from "./social-share-constants"
import { useSocialShare } from "./social-share-hooks"
import type { SocialShareProps } from "./social-share-type"

export function SocialShare({ url, title = "", description = "", className, platforms = DEFAULT_SHARE_PLATFORMS, display = "icon-label", onShare, onError }: SocialShareProps) {
  const { share, copyLinkStatus } = useSocialShare({ url, title, description, onShare, onError })
  const copyLinkAnnouncement = copyLinkStatus === "idle" ? "" : COPY_LINK_STATUS_CONTENT[copyLinkStatus].announcement

  return (
    <TooltipProvider>
      <div role="group" aria-label="Share this page" className={cn("flex flex-wrap gap-2", className)}>
        {platforms.map((platform) => (
          <ShareButton
            key={platform}
            config={SHARE_PLATFORM_CONFIGS[platform]}
            display={display}
            copyLinkStatus={platform === "native" ? copyLinkStatus : "idle"}
            onClick={() => void share(platform)}
          />
        ))}
      </div>
      {/* Announces the copy result, which has no dialog of its own. */}
      <span className="sr-only" aria-live="polite">
        {copyLinkAnnouncement}
      </span>
    </TooltipProvider>
  )
}
