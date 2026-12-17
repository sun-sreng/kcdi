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

export const useCanvasPanZoom = (canvasRef: React.RefObject<HTMLCanvasElement | null>) => {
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

    // React's touch listeners are passive, so preventDefault would only log an
    // error there; the canvas's `touch-none` class already stops touch scrolling.
    if (!("touches" in e)) e.preventDefault()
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

  // React attaches wheel listeners as passive, where preventDefault is ignored
  // and the page scrolls while zooming. A native non-passive listener can stop it.
  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const onWheel = (e: WheelEvent) => {
      e.preventDefault()
      const delta = e.deltaY * -WHEEL_ZOOM_FACTOR
      setScale((s) => clampScale(s + delta, MIN_SCALE, MAX_SCALE))
    }

    canvas.addEventListener("wheel", onWheel, { passive: false })
    return () => canvas.removeEventListener("wheel", onWheel)
  }, [canvasRef])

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
    }),
  }
}

/** Loads the selected frame's overlay image; null for gradient-only frames. */
export const useFrameImage = (frame: Frame) => {
  const [frameImage, setFrameImage] = useState<HTMLImageElement | null>(null)

  useEffect(() => {
    if (!frame.imageSrc) {
      setFrameImage(null)
      return
    }

    // Ignore an image that finishes loading after the user picked another frame;
    // otherwise it would replace the current frame on the canvas.
    let cancelled = false
    const img = new Image()
    img.crossOrigin = "anonymous"
    img.onload = () => {
      if (!cancelled) setFrameImage(img)
    }
    img.src = frame.imageSrc

    return () => {
      cancelled = true
    }
  }, [frame])

  return frameImage
}
