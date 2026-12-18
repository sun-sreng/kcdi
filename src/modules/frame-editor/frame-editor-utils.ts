import { MAX_SCALE, MIN_SCALE, MOBILE_USER_AGENT_PATTERN } from "./frame-editor-constants"
import type { DrawRect, FrameGradient, Point } from "./frame-editor-type"

/**
 * Builds the canvas gradient for a frame ring of the given size. A radial
 * gradient runs across the ring itself, from `innerRadiusRatio` to the edge.
 */
export const createGradient = (ctx: CanvasRenderingContext2D, { type, stops }: FrameGradient, size: number, innerRadiusRatio: number) => {
  const radius = size / 2
  const gradient = type === "radial" ? ctx.createRadialGradient(radius, radius, radius * innerRadiusRatio, radius, radius, radius) : ctx.createLinearGradient(0, 0, size, size)

  for (const { offset, color } of stops) gradient.addColorStop(offset, color)

  return gradient
}

/**
 * Where to draw the user's image so its shorter side fills `size * scale`,
 * centred on the canvas and shifted by the pan offset.
 */
export function computeImageDrawRect(image: { width: number; height: number }, size: number, scale: number, offset: Point): DrawRect {
  const imgAspect = image.width / image.height
  let width: number
  let height: number

  if (imgAspect > 1) {
    height = size * scale
    width = height * imgAspect
  } else {
    width = size * scale
    height = width / imgAspect
  }

  return {
    x: (size - width) / 2 + offset.x,
    y: (size - height) / 2 + offset.y,
    width,
    height,
  }
}

export const isImageFile = (file: File) => file.type.startsWith("image/")

export const isMobileUserAgent = (userAgent: string) => MOBILE_USER_AGENT_PATTERN.test(userAgent)

export const clampScale = (scale: number, min: number, max: number) => Math.min(Math.max(min, scale), max)

/** Keeps the editor zoom within MIN_SCALE and MAX_SCALE. */
export const clampZoom = (scale: number) => clampScale(scale, MIN_SCALE, MAX_SCALE)

/** The average position of a set of points, such as the fingers on the canvas. */
export const getMidpoint = (points: Point[]): Point => {
  if (points.length === 0) return { x: 0, y: 0 }
  const sum = points.reduce((acc, p) => ({ x: acc.x + p.x, y: acc.y + p.y }), { x: 0, y: 0 })
  return { x: sum.x / points.length, y: sum.y / points.length }
}

export const getDistance = (a: Point, b: Point) => Math.hypot(b.x - a.x, b.y - a.y)
