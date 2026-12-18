import { FacebookFIcon, LinkedInIcon, TelegramIcon, XIcon } from "@gmana/ui/components/brand-icons"
import { CheckIcon, Share2Icon, XIcon as CrossIcon } from "lucide-react"

import type { CopyLinkStatus, ShareButtonContent, SharePlatform, SharePlatformConfig } from "./social-share-type"

export const DEFAULT_SHARE_PLATFORMS: SharePlatform[] = ["facebook", "x", "linkedin", "telegram", "native"]

// Brand colors keep white icons at 3:1 contrast or better, the minimum for icons.
// X and the native button use theme tokens, so they invert with the theme instead of
// disappearing into a dark background.
export const SHARE_PLATFORM_CONFIGS: Record<SharePlatform, SharePlatformConfig> = {
  facebook: {
    label: "Facebook",
    actionLabel: "Share on Facebook",
    icon: FacebookFIcon,
    colorClassName: "bg-[#1877f2] text-white hover:bg-[#1877f2]/85",
  },
  x: {
    label: "X",
    actionLabel: "Share on X",
    icon: XIcon,
    colorClassName: "bg-foreground text-background hover:bg-foreground/85",
  },
  linkedin: {
    label: "LinkedIn",
    actionLabel: "Share on LinkedIn",
    icon: LinkedInIcon,
    colorClassName: "bg-[#0a66c2] text-white hover:bg-[#0a66c2]/85",
  },
  telegram: {
    label: "Telegram",
    actionLabel: "Share on Telegram",
    icon: TelegramIcon,
    colorClassName: "bg-[#0088cc] text-white hover:bg-[#0088cc]/85",
  },
  native: {
    label: "Share",
    actionLabel: "Share this page",
    icon: Share2Icon,
    colorClassName: "border-border bg-secondary text-secondary-foreground hover:bg-secondary/80",
  },
}

/** How long the native button shows the copy result before turning back into "Share". */
export const COPY_LINK_STATUS_DURATION_MS = 2000

/** What the native button shows, and screen readers hear, after trying to copy the link. */
export const COPY_LINK_STATUS_CONTENT: Record<Exclude<CopyLinkStatus, "idle">, ShareButtonContent & { announcement: string }> = {
  copied: {
    label: "Copied",
    actionLabel: "Link copied",
    icon: CheckIcon,
    announcement: "Link copied to clipboard",
  },
  failed: {
    label: "Couldn't copy",
    actionLabel: "Couldn't copy link",
    icon: CrossIcon,
    announcement: "Couldn't copy the link",
  },
}
