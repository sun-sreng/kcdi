import { useCallback, useEffect, useRef, useState } from "react"

import { MAX_SCALE, MIN_SCALE, WHEEL_ZOOM_FACTOR } from "./frame-editor-constants"
import type { Frame } from "./frame-editor-type"
import { clampScale } from "./frame-editor-utils"

const getClientCoords = (e: React.MouseEvent | React.TouchEvent) => {
  if ("touches" in e) {
    return { x: e.touches[0].clientX, y: e.touches[0].clientY }
  }
  return { x: e.clientX, y: e.clientY }
}

export const useCanvasPanZoom = () => {
  const [offset, setOffset] = useState({ x: 0, y: 0 })
  const [scale, setScale] = useState(1)

  const isDraggingRef = useRef(false)

  const startDragPoint = useRef({
    mouseX: 0,
    mouseY: 0,
    offsetX: 0,
    offsetY: 0,
  })
  const animationFrameId = useRef<number>(0)

  const reset = useCallback(() => {
    setOffset({ x: 0, y: 0 })
    setScale(1)
  }, [])

  const onInteractionStart = useCallback(
    (e: React.MouseEvent | React.TouchEvent) => {
      isDraggingRef.current = true
      const coords = getClientCoords(e)

      startDragPoint.current = {
        mouseX: coords.x,
        mouseY: coords.y,
        offsetX: offset.x,
        offsetY: offset.y,
      }
    },
    [offset]
  )

  const onInteractionMove = useCallback((e: React.MouseEvent | React.TouchEvent) => {
    if (!isDraggingRef.current) return

    e.preventDefault()
    cancelAnimationFrame(animationFrameId.current!)

    animationFrameId.current = requestAnimationFrame(() => {
      const coords = getClientCoords(e)

      const deltaX = coords.x - startDragPoint.current.mouseX
      const deltaY = coords.y - startDragPoint.current.mouseY

      setOffset({
        x: startDragPoint.current.offsetX + deltaX,
        y: startDragPoint.current.offsetY + deltaY,
      })
    })
  }, [])

  const onInteractionEnd = useCallback(() => {
    isDraggingRef.current = false
    cancelAnimationFrame(animationFrameId.current!)
  }, [])

  const onWheel = useCallback((e: React.WheelEvent) => {
    e.preventDefault()
    const delta = e.deltaY * -WHEEL_ZOOM_FACTOR
    setScale((s) => clampScale(s + delta, MIN_SCALE, MAX_SCALE))
  }, [])

  return {
    offset,
    scale,
    setScale,
    reset,
    getCanvasProps: () => ({
      onMouseDown: onInteractionStart,
      onTouchStart: onInteractionStart,
      onMouseMove: onInteractionMove,
      onTouchMove: onInteractionMove,
      onMouseUp: onInteractionEnd,
      onMouseLeave: onInteractionEnd,
      onTouchEnd: onInteractionEnd,
      onWheel: onWheel,
    }),
  }
}

/** Loads the selected frame's overlay image; null for gradient-only frames. */
export const useFrameImage = (frame: Frame) => {
  const [frameImage, setFrameImage] = useState<HTMLImageElement | null>(null)

  useEffect(() => {
    if (frame.imageSrc) {
      const img = new Image()
      img.crossOrigin = "anonymous"
      img.onload = () => setFrameImage(img)
      img.src = frame.imageSrc
    } else {
      setFrameImage(null)
    }
  }, [frame])

  return frameImage
}
