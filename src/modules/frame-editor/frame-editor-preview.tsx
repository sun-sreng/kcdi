import { useEffect, useRef } from "react"

import { drawFramePreview } from "./frame-editor-functions"
import type { Frame } from "./frame-editor-type"

export const FramePreview = ({ frame }: { frame: Frame }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    if (canvasRef.current) drawFramePreview(canvasRef.current, frame)
  }, [frame])

  return <canvas ref={canvasRef} className="h-12 w-12 rounded-full sm:h-14 sm:w-14" />
}
