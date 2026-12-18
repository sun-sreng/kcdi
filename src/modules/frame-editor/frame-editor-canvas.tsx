import { Button } from "@gmana/ui/components/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@gmana/ui/components/card"
import { Slider } from "@gmana/ui/components/slider"
import { cn } from "cn"
import { Download, ImagePlus, Minus, Plus, RotateCcw } from "lucide-react"

import { MAX_SCALE, MIN_SCALE, SCALE_STEP, ZOOM_BUTTON_STEP } from "./frame-editor-constants"
import { useFileDrop } from "./frame-editor-hooks"

export const CanvasEditor = ({
  userImage,
  scale,
  isPanning,
  setScale,
  zoomBy,
  onReset,
  canvasProps,
  onDownload,
  onBrowse,
  onImageUpload,
}: {
  userImage: HTMLImageElement | null
  scale: number
  isPanning: boolean
  setScale: (s: number) => void
  zoomBy: (delta: number) => void
  onReset: () => void
  canvasProps: React.HTMLAttributes<HTMLCanvasElement> & {
    ref?: React.RefObject<HTMLCanvasElement>
  }
  onDownload: () => void
  onBrowse: () => void
  onImageUpload: (file: File) => void
}) => {
  const { isDragging, dropProps } = useFileDrop(onImageUpload)

  return (
    <Card className="flex flex-col">
      <CardHeader>
        <CardTitle className="text-lg">Preview & download</CardTitle>
        <CardDescription>{userImage ? "Drag to move. Pinch, scroll or use the slider to zoom." : "Your framed picture will appear here."}</CardDescription>
      </CardHeader>
      <CardContent className="flex grow items-center justify-center p-4">
        <div {...dropProps} className="relative aspect-square w-full max-w-[300px] sm:max-w-[360px] lg:max-w-[420px]">
          <canvas
            {...canvasProps}
            ref={canvasProps.ref}
            tabIndex={userImage ? 0 : -1}
            role="img"
            aria-label={userImage ? "Framed photo. Use arrow keys to move, plus and minus to zoom, 0 to reset." : "Empty preview"}
            className={cn(
              "h-full w-full touch-none rounded-full shadow-lg ring-1 ring-border transition-shadow select-none focus-visible:ring-4 focus-visible:ring-ring/50 focus-visible:outline-none",
              userImage ? (isPanning ? "cursor-grabbing" : "cursor-grab") : "bg-muted"
            )}
          />
          {!userImage && (
            <button
              type="button"
              onClick={onBrowse}
              className={cn(
                "absolute inset-[5%] flex flex-col items-center justify-center gap-2 rounded-full border-2 border-dashed text-muted-foreground transition-colors focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none",
                isDragging ? "border-primary bg-primary/10 text-primary" : "border-transparent hover:border-primary/40 hover:text-foreground"
              )}
            >
              <ImagePlus className="size-10 opacity-60 sm:size-12" />
              <span className="text-sm font-medium">{isDragging ? "Drop to add" : "Tap to add a photo"}</span>
            </button>
          )}
        </div>
      </CardContent>
      {userImage && (
        <CardFooter className="flex-col items-stretch gap-4">
          <div className="space-y-2">
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Zoom</span>
              <span className="font-medium tabular-nums">{Math.round(scale * 100)}%</span>
            </div>
            <div className="flex items-center gap-3">
              <Button variant="outline" size="icon-sm" onClick={() => zoomBy(-ZOOM_BUTTON_STEP)} disabled={scale <= MIN_SCALE} aria-label="Zoom out">
                <Minus />
              </Button>
              <Slider
                value={scale}
                onValueChange={(value) => setScale(Array.isArray(value) ? value[0] : value)}
                min={MIN_SCALE}
                max={MAX_SCALE}
                step={SCALE_STEP}
                aria-label="Zoom"
                className="flex-1 touch-manipulation"
              />
              <Button variant="outline" size="icon-sm" onClick={() => zoomBy(ZOOM_BUTTON_STEP)} disabled={scale >= MAX_SCALE} aria-label="Zoom in">
                <Plus />
              </Button>
            </div>
          </div>
          <div className="grid grid-cols-[auto_1fr] gap-3">
            <Button variant="outline" size="lg" onClick={onReset} icon={<RotateCcw />} className="touch-manipulation">
              Reset
            </Button>
            <Button onClick={onDownload} size="lg" icon={<Download />} className="touch-manipulation">
              Download image
            </Button>
          </div>
        </CardFooter>
      )}
    </Card>
  )
}
