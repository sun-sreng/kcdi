import { useEffect, useRef } from "react"

import { drawFramePreview } from "./frame-editor-functions"
import { useFrameImage } from "./frame-editor-hooks"
import type { Frame } from "./frame-editor-type"

export const FramePreview = ({ frame }: { frame: Frame }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const frameImage = useFrameImage(frame)

  useEffect(() => {
    if (canvasRef.current) drawFramePreview(canvasRef.current, frame, frameImage)
  }, [frame, frameImage])

  return <canvas ref={canvasRef} className="h-12 w-12 rounded-full sm:h-14 sm:w-14" />
}
