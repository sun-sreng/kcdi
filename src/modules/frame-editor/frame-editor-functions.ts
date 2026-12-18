import { CANVAS_INNER_RADIUS_RATIO, CANVAS_SIZE, PREVIEW_INNER_RADIUS_RATIO, PREVIEW_PLACEHOLDER_COLOR, PREVIEW_SIZE } from "./frame-editor-constants"
import type { Frame, Point } from "./frame-editor-type"
import { computeImageDrawRect, createGradient, isMobileUserAgent } from "./frame-editor-utils"

interface FrameCompositeOptions {
  userImage: HTMLImageElement | null
  frameImage: HTMLImageElement | null
  frame: Frame
  offset: Point
  scale: number
}

/** Adds a circle centred on a square canvas of side `size` to the current path. */
function arcAtCenter(ctx: CanvasRenderingContext2D, size: number, radius: number, counterclockwise = false) {
  const center = size / 2
  ctx.arc(center, center, radius, 0, Math.PI * 2, counterclockwise)
}

/** Fills the ring between `innerRadiusRatio` of the radius and the edge of the canvas. */
function fillRing(ctx: CanvasRenderingContext2D, size: number, innerRadiusRatio: number, fill: string | CanvasGradient) {
  const outerRadius = size / 2
  ctx.beginPath()
  arcAtCenter(ctx, size, outerRadius)
  // Drawn the other way round, so the nonzero fill rule leaves the middle empty.
  arcAtCenter(ctx, size, outerRadius * innerRadiusRatio, true)
  ctx.fillStyle = fill
  ctx.fill()
}

/** Draws the user's image clipped to a circle, with the selected frame ring on top. */
export function drawFrameComposite(canvas: HTMLCanvasElement, { userImage, frameImage, frame, offset, scale }: FrameCompositeOptions) {
  const ctx = canvas.getContext("2d")
  if (!ctx) return

  const size = CANVAS_SIZE
  const outerRadius = size / 2
  canvas.width = size
  canvas.height = size
  ctx.clearRect(0, 0, size, size)

  ctx.save()
  ctx.beginPath()
  arcAtCenter(ctx, size, outerRadius)
  ctx.clip()

  if (userImage) {
    ctx.save()
    ctx.beginPath()
    arcAtCenter(ctx, size, outerRadius * CANVAS_INNER_RADIUS_RATIO)
    ctx.clip()

    const rect = computeImageDrawRect(userImage, size, scale, offset)
    ctx.drawImage(userImage, rect.x, rect.y, rect.width, rect.height)
    ctx.restore()
  }

  if (frameImage) {
    ctx.drawImage(frameImage, 0, 0, size, size)
  } else if (frame.gradient) {
    fillRing(ctx, size, CANVAS_INNER_RADIUS_RATIO, createGradient(ctx, frame.gradient, size, CANVAS_INNER_RADIUS_RATIO))
  }

  ctx.restore()
}

/**
 * Draws a frame thumbnail: a grey disc with the frame ring on top. Pass the
 * frame's loaded overlay image, or null to draw its gradient (or nothing yet).
 */
export function drawFramePreview(canvas: HTMLCanvasElement, frame: Frame, frameImage: HTMLImageElement | null) {
  const ctx = canvas.getContext("2d")
  if (!ctx) return

  const size = PREVIEW_SIZE
  canvas.width = size
  canvas.height = size
  ctx.clearRect(0, 0, size, size)

  ctx.beginPath()
  arcAtCenter(ctx, size, (size / 2) * PREVIEW_INNER_RADIUS_RATIO)
  ctx.fillStyle = PREVIEW_PLACEHOLDER_COLOR
  ctx.fill()

  if (frameImage) {
    ctx.drawImage(frameImage, 0, 0, size, size)
  } else if (frame.gradient) {
    fillRing(ctx, size, PREVIEW_INNER_RADIUS_RATIO, createGradient(ctx, frame.gradient, size, PREVIEW_INNER_RADIUS_RATIO))
  }
}

/** Reads an uploaded file into a loaded image element. */
export function readImageFile(file: File): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader()
    reader.onload = (e) => {
      const img = new Image()
      img.onload = () => resolve(img)
      img.onerror = reject
      img.src = e.target?.result as string
    }
    reader.onerror = reject
    reader.readAsDataURL(file)
  })
}

/**
 * Saves the canvas as a PNG. Mobile browsers ignore the download attribute,
 * so there the image opens in a new window to be saved with a long press.
 */
export function downloadCanvasImage(canvas: HTMLCanvasElement, frameId: string, userAgent: string = navigator.userAgent) {
  const dataUrl = canvas.toDataURL("image/png")

  if (isMobileUserAgent(userAgent)) {
    openImageForLongPressSave(dataUrl)
    return
  }

  const link = document.createElement("a")
  link.download = `profile-${frameId}.png`
  link.href = dataUrl
  link.click()
}

function openImageForLongPressSave(dataUrl: string) {
  const newWindow = window.open()
  if (!newWindow) return
  newWindow.document.write(buildLongPressSaveHtml(dataUrl))
}

/** The page shown on mobile, where the user long-presses the image to save it. */
export function buildLongPressSaveHtml(dataUrl: string) {
  return `<!DOCTYPE html>
<html>
  <head>
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>Download Profile Picture</title>
    <style>
      body { margin: 0; padding: 20px; text-align: center; background: #f5f5f5; font-family: system-ui, sans-serif; }
      img { max-width: 100%; border-radius: 50%; box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15); }
      button { padding: 10px 20px; background: #007bff; color: white; border: none; border-radius: 5px; cursor: pointer; }
    </style>
  </head>
  <body>
    <h2>Your Profile Picture</h2>
    <img src="${dataUrl}" alt="Your framed profile picture" />
    <p>Long press the image above to save it to your device.</p>
    <button onclick="window.close()">Close</button>
  </body>
</html>`
}
