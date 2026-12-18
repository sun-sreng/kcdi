import { useCallback, useEffect, useRef, useState } from "react"

import { KEYBOARD_PAN_FAST_MULTIPLIER, KEYBOARD_PAN_STEP, WHEEL_ZOOM_FACTOR, ZOOM_BUTTON_STEP } from "./frame-editor-constants"
import type { Frame, Point } from "./frame-editor-type"
import { clampZoom, getDistance, getMidpoint, isImageFile } from "./frame-editor-utils"

interface Gesture {
  /** Midpoint of the pointers when the gesture (re)started, in CSS pixels. */
  start: Point
  startOffset: Point
  /** Distance between two pointers at the start; 0 for a one-pointer drag. */
  startDistance: number
  startScale: number
}

/**
 * Pan (drag), pinch, wheel and keyboard zoom for the editor canvas.
 * The offset is kept in canvas pixels, so pointer movement is converted from
 * CSS pixels: otherwise the photo would lag behind the finger whenever the
 * canvas is displayed smaller than its 500px drawing size.
 */
export type CanvasPanZoom = ReturnType<typeof useCanvasPanZoom>

export const useCanvasPanZoom = (canvasRef: React.RefObject<HTMLCanvasElement | null>) => {
  const [offset, setOffset] = useState<Point>({ x: 0, y: 0 })
  const [scale, setScaleState] = useState(1)
  const [isPanning, setIsPanning] = useState(false)

  const offsetRef = useRef(offset)
  const scaleRef = useRef(scale)
  offsetRef.current = offset
  scaleRef.current = scale

  const pointers = useRef(new Map<number, Point>())
  const gesture = useRef<Gesture | null>(null)

  const setScale = useCallback((nextScale: number) => setScaleState(clampZoom(nextScale)), [])
  const zoomBy = useCallback((delta: number) => setScaleState((current) => clampZoom(current + delta)), [])

  const reset = useCallback(() => {
    setOffset({ x: 0, y: 0 })
    setScaleState(1)
  }, [])

  /** Canvas pixels per CSS pixel. */
  const getPixelRatio = () => {
    const canvas = canvasRef.current
    if (!canvas) return 1
    const { width } = canvas.getBoundingClientRect()
    return width > 0 ? canvas.width / width : 1
  }

  // Restart from the current state whenever a finger is added or lifted, so the
  // photo doesn't jump when a pinch turns into a drag or back.
  const beginGesture = () => {
    const points = [...pointers.current.values()]
    if (points.length === 0) {
      gesture.current = null
      setIsPanning(false)
      return
    }
    gesture.current = {
      start: getMidpoint(points),
      startOffset: offsetRef.current,
      startDistance: points.length >= 2 ? getDistance(points[0], points[1]) : 0,
      startScale: scaleRef.current,
    }
    setIsPanning(true)
  }

  const onPointerDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (e.pointerType === "mouse" && e.button !== 0) return
    e.currentTarget.setPointerCapture(e.pointerId)
    pointers.current.set(e.pointerId, { x: e.clientX, y: e.clientY })
    beginGesture()
  }

  const onPointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!pointers.current.has(e.pointerId) || !gesture.current) return
    pointers.current.set(e.pointerId, { x: e.clientX, y: e.clientY })

    const points = [...pointers.current.values()]
    const { start, startOffset, startDistance, startScale } = gesture.current
    const center = getMidpoint(points)
    const ratio = getPixelRatio()

    setOffset({
      x: startOffset.x + (center.x - start.x) * ratio,
      y: startOffset.y + (center.y - start.y) * ratio,
    })
    if (startDistance > 0 && points.length >= 2) {
      setScale(startScale * (getDistance(points[0], points[1]) / startDistance))
    }
  }

  const onPointerEnd = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!pointers.current.delete(e.pointerId)) return
    beginGesture()
  }

  const onKeyDown = (e: React.KeyboardEvent<HTMLCanvasElement>) => {
    const step = e.shiftKey ? KEYBOARD_PAN_STEP * KEYBOARD_PAN_FAST_MULTIPLIER : KEYBOARD_PAN_STEP
    const pan = (dx: number, dy: number) => setOffset((o) => ({ x: o.x + dx, y: o.y + dy }))

    switch (e.key) {
      case "ArrowLeft":
        pan(-step, 0)
        break
      case "ArrowRight":
        pan(step, 0)
        break
      case "ArrowUp":
        pan(0, -step)
        break
      case "ArrowDown":
        pan(0, step)
        break
      case "+":
      case "=":
        zoomBy(ZOOM_BUTTON_STEP)
        break
      case "-":
      case "_":
        zoomBy(-ZOOM_BUTTON_STEP)
        break
      case "0":
        reset()
        break
      default:
        return
    }
    e.preventDefault()
  }

  // React attaches wheel listeners as passive, where preventDefault is ignored
  // and the page scrolls while zooming. A native non-passive listener can stop it.
  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const onWheel = (e: WheelEvent) => {
      e.preventDefault()
      zoomBy(e.deltaY * -WHEEL_ZOOM_FACTOR)
    }

    canvas.addEventListener("wheel", onWheel, { passive: false })
    return () => canvas.removeEventListener("wheel", onWheel)
  }, [canvasRef, zoomBy])

  return {
    offset,
    scale,
    isPanning,
    setScale,
    zoomBy,
    reset,
    getCanvasProps: () => ({
      ref: canvasRef,
      onPointerDown,
      onPointerMove,
      onPointerUp: onPointerEnd,
      onPointerCancel: onPointerEnd,
      onKeyDown,
    }),
  }
}

/** Loads a frame's overlay image; null for gradient-only frames and while loading. */
export const useFrameImage = ({ imageSrc }: Frame) => {
  const [frameImage, setFrameImage] = useState<HTMLImageElement | null>(null)

  useEffect(() => {
    if (!imageSrc) {
      setFrameImage(null)
      return
    }

    // Ignore an image that finishes loading after the frame changed;
    // otherwise it would replace the current frame on the canvas.
    let cancelled = false
    const img = new Image()
    img.crossOrigin = "anonymous"
    img.onload = () => {
      if (!cancelled) setFrameImage(img)
    }
    img.src = imageSrc

    return () => {
      cancelled = true
    }
  }, [imageSrc])

  return frameImage
}

/**
 * Drag-and-drop of a file onto an element. Counts enter/leave events so the
 * highlight doesn't flicker while the file passes over child elements.
 */
export const useFileDrop = (onFile: (file: File) => void) => {
  const [isDragging, setIsDragging] = useState(false)
  const depth = useRef(0)

  const dropProps = {
    onDragEnter: (e: React.DragEvent) => {
      e.preventDefault()
      depth.current += 1
      setIsDragging(true)
    },
    onDragOver: (e: React.DragEvent) => e.preventDefault(),
    onDragLeave: () => {
      depth.current = Math.max(0, depth.current - 1)
      if (depth.current === 0) setIsDragging(false)
    },
    onDrop: (e: React.DragEvent) => {
      e.preventDefault()
      depth.current = 0
      setIsDragging(false)
      const file = e.dataTransfer.files?.[0]
      if (file) onFile(file)
    },
  }

  return { isDragging, dropProps }
}

/** Calls onFile with an image pasted anywhere on the page (Ctrl/Cmd+V). */
export const usePasteImage = (onFile: (file: File) => void) => {
  const onFileRef = useRef(onFile)
  onFileRef.current = onFile

  useEffect(() => {
    const onPaste = (e: ClipboardEvent) => {
      const target = e.target as HTMLElement | null
      if (target?.closest("input, textarea, [contenteditable='true']")) return
      const file = [...(e.clipboardData?.files ?? [])].find(isImageFile)
      if (!file) return
      e.preventDefault()
      onFileRef.current(file)
    }

    window.addEventListener("paste", onPaste)
    return () => window.removeEventListener("paste", onPaste)
  }, [])
}
