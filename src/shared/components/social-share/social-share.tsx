import { cn } from "@/shared/utils/cn"

import { ShareButton } from "./social-share-button"
import { SHARE_CONFIGS } from "./social-share-constants"
import { useShare } from "./social-share-hooks"
import type { ShareProps } from "./social-share-type"

export const SocialShare: React.FC<ShareProps> = ({
  url = typeof window !== "undefined" ? window.location.href : "",
  title = "",
  description = "",
  className = "",
  onShare,
  platforms = ["facebook", "twitter", "linkedin", "telegram", "native"],
  display = "icon-label",
}) => {
  const { handleShare } = useShare({
    url,
    title,
    description,
    onShare,
  })

  return (
    <div className={cn("flex w-full flex-wrap gap-2", className)}>
      {platforms.map((platform) => (
        <ShareButton
          key={platform}
          config={SHARE_CONFIGS[platform]}
          display={display}
          onClick={() => handleShare(platform)}
        />
      ))}
    </div>
  )
}
