import { Button } from "@gmana/ui/components/button"
import { Tooltip, TooltipContent, TooltipTrigger } from "@gmana/ui/components/tooltip"
import { cn } from "cn"

import { COPY_LINK_STATUS_CONTENT } from "./social-share-constants"
import type { CopyLinkStatus, ShareButtonDisplay, SharePlatformConfig } from "./social-share-type"

interface ShareButtonProps {
  config: SharePlatformConfig
  display: ShareButtonDisplay
  /** Native button only: the copy result replaces the button's icon and text while it shows. */
  copyLinkStatus?: CopyLinkStatus
  onClick: () => void
  className?: string
}

export function ShareButton({ config, display, copyLinkStatus = "idle", onClick, className }: ShareButtonProps) {
  const { label, actionLabel, icon: Icon } = copyLinkStatus === "idle" ? config : COPY_LINK_STATUS_CONTENT[copyLinkStatus]
  const isIconOnly = display === "icon"
  const showsIcon = display !== "label"

  const button = (
    <Button
      type="button"
      size={isIconOnly ? "icon" : "default"}
      onClick={onClick}
      aria-label={isIconOnly ? actionLabel : undefined}
      className={cn("rounded-full border-transparent transition-[background-color,transform] active:scale-95", config.colorClassName, className)}
    >
      {showsIcon && <Icon className="size-4" aria-hidden="true" />}
      {!isIconOnly && label}
    </Button>
  )

  // A visible label already names the button; the tooltip is only for icon-only buttons.
  if (!isIconOnly) return button

  return (
    <Tooltip>
      <TooltipTrigger render={button} />
      <TooltipContent>{actionLabel}</TooltipContent>
    </Tooltip>
  )
}
