import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/shared/components/ui/card"
import { cn } from "@/shared/utils/cn"

import { frames } from "./frame-editor-constants"
import { FramePreview } from "./frame-editor-preview"
import type { Frame } from "./frame-editor-type"

export const FrameSelector = ({ selectedFrameId, onSelectFrame }: { selectedFrameId: string; onSelectFrame: (frame: Frame) => void }) => {
  return (
    <Card>
      <CardHeader className="pb-4">
        <CardTitle className="text-lg">Choose Frame</CardTitle>
        <CardDescription>Select a frame to apply to your profile picture.</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-4 gap-3 sm:grid-cols-5 md:grid-cols-6 lg:grid-cols-7">
          {frames.map((frame) => (
            <button
              key={frame.id}
              onClick={() => onSelectFrame(frame)}
              className={cn(
                "flex touch-manipulation flex-col items-center gap-2 rounded-lg border p-2 text-center transition-all focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:outline-none",
                selectedFrameId === frame.id
                  ? "border-primary bg-primary/10 ring-2 ring-primary/20"
                  : "border-border bg-transparent hover:border-primary/50 hover:bg-accent active:bg-accent/80"
              )}
            >
              <FramePreview frame={frame} />
              <span className="w-full truncate text-xs font-medium">{frame.name}</span>
            </button>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
