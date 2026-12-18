import { Button } from "@gmana/ui/components/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@gmana/ui/components/card"
import { Slider } from "@gmana/ui/components/slider"
import { cn } from "cn"
import { Download, ImageIcon } from "lucide-react"

import { MAX_SCALE, MIN_SCALE, SCALE_STEP } from "./frame-editor-constants"

export const CanvasEditor = ({
  userImage,
  scale,
  setScale,
  canvasProps,
  onDownload,
}: {
  userImage: HTMLImageElement | null
  scale: number
  setScale: (s: number) => void
  canvasProps: React.HTMLAttributes<HTMLCanvasElement> & {
    ref?: React.RefObject<HTMLCanvasElement>
  }
  onDownload: () => void
}) => {
  return (
    <Card className="flex flex-col">
      <CardHeader>
        <CardTitle className="text-lg">Preview & Adjust</CardTitle>
        <CardDescription>Drag to position and pinch or use the slider to zoom.</CardDescription>
      </CardHeader>
      <CardContent className="flex flex-grow items-center justify-center p-4">
        <div className="relative aspect-square w-full max-w-[300px] sm:max-w-[350px]">
          <canvas ref={canvasProps.ref} className={cn("h-full w-full touch-none rounded-full shadow-inner", userImage ? "cursor-move" : "bg-muted")} {...canvasProps} />
          {!userImage && (
            <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center text-muted-foreground">
              <ImageIcon size={40} className="mb-2 opacity-50 sm:mb-3 sm:size-48" />
            </div>
          )}
        </div>
      </CardContent>
      {userImage && (
        <CardFooter className="flex-col items-stretch gap-4">
          <div className="space-y-2">
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Zoom</span>
              <span className="font-medium">{Math.round(scale * 100)}%</span>
            </div>
            <Slider
              value={scale}
              onValueChange={(value) => setScale(Array.isArray(value) ? value[0] : value)}
              min={MIN_SCALE}
              max={MAX_SCALE}
              step={SCALE_STEP}
              className="touch-manipulation"
            />
          </div>
          <Button onClick={onDownload} size="lg" className="touch-manipulation">
            <Download className="mr-2 h-4 w-4" />
            Download Image
          </Button>
        </CardFooter>
      )}
    </Card>
  )
}
