import React from "react"

import { Button } from "@/shared/components/ui/button"
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/shared/components/ui/tooltip"
import { cn } from "@/shared/utils/cn"

import type { ShareButtonProps } from "./social-share-type"

export const ShareButton: React.FC<ShareButtonProps> = ({ config, onClick, className = "", display = "icon-label" }) => {
  const { icon: Icon, label, color } = config
  const showIcon = display !== "label"
  const showLabel = display !== "icon"

  return (
    <TooltipProvider>
      <Tooltip>
        <TooltipTrigger asChild>
          <Button
            variant="outline"
            size={showLabel ? "default" : "icon"}
            onClick={onClick}
            type="button"
            aria-label={showLabel ? undefined : `Share to ${label}`}
            className={cn("rounded-full", className, color)}
          >
            {showIcon && <Icon className="h-4 w-4" aria-hidden="true" />}
            {showLabel && label}
          </Button>
        </TooltipTrigger>
        <TooltipContent className="rounded-none border">
          <p>Share to {label}</p>
        </TooltipContent>
      </Tooltip>
    </TooltipProvider>
  )
}
