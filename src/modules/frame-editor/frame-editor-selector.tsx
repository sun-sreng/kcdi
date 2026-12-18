import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@gmana/ui/components/card"
import { cn } from "cn"
import { Check } from "lucide-react"

import { frames } from "./frame-editor-constants"
import { FramePreview } from "./frame-editor-preview"
import type { Frame } from "./frame-editor-type"

export const FrameSelector = ({ selectedFrameId, onSelectFrame }: { selectedFrameId: string; onSelectFrame: (frame: Frame) => void }) => {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-lg">2. Choose a frame</CardTitle>
        <CardDescription>Tap a frame to see it on your photo.</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-4 gap-3 sm:grid-cols-5">
          {frames.map((frame) => {
            const isSelected = selectedFrameId === frame.id
            return (
              <button
                key={frame.id}
                type="button"
                aria-pressed={isSelected}
                onClick={() => onSelectFrame(frame)}
                className={cn(
                  "relative flex touch-manipulation flex-col items-center gap-2 rounded-lg border p-2 text-center transition-all focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:outline-none",
                  isSelected ? "border-primary bg-primary/10 ring-2 ring-primary/20" : "border-border bg-transparent hover:border-primary/50 hover:bg-accent active:scale-95"
                )}
              >
                {isSelected && (
                  <span className="absolute top-1 right-1 flex size-5 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-sm">
                    <Check className="size-3" strokeWidth={3} />
                  </span>
                )}
                <FramePreview frame={frame} />
                <span className={cn("w-full truncate text-xs", isSelected ? "font-semibold text-primary" : "font-medium")}>{frame.name}</span>
              </button>
            )
          })}
        </div>
      </CardContent>
    </Card>
  )
}
