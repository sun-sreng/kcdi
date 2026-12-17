import React from "react"

import { Button } from "@/shared/components/ui/button"
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/shared/components/ui/tooltip"
import { cn } from "@/shared/utils/cn"

import type { ShareButtonProps } from "./social-share-type"

export const ShareButton: React.FC<ShareButtonProps> = ({ config, onClick, className = "" }) => {
  const { icon: Icon, label, color } = config

  return (
    <TooltipProvider>
      <Tooltip>
        <TooltipTrigger asChild>
          <Button variant="outline" onClick={onClick} type="button" className={cn(className, color)}>
            <Icon className="h-4 w-4" />
            {label}
          </Button>
        </TooltipTrigger>
        <TooltipContent className="rounded-none border">
          <p>Shared To {label}</p>
        </TooltipContent>
      </Tooltip>
    </TooltipProvider>
  )
}
