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

/** Draws the user's image clipped to a circle, with the selected frame ring on top. */
export function drawFrameComposite(canvas: HTMLCanvasElement, { userImage, frameImage, frame, offset, scale }: FrameCompositeOptions) {
  const ctx = canvas.getContext("2d")
  if (!ctx) return

  const size = CANVAS_SIZE
  canvas.width = size
  canvas.height = size
  ctx.clearRect(0, 0, size, size)

  ctx.save()
  ctx.beginPath()
  ctx.arc(size / 2, size / 2, size / 2, 0, Math.PI * 2)
  ctx.clip()

  const outerRadius = size / 2
  const innerRadius = outerRadius * CANVAS_INNER_RADIUS_RATIO

  if (userImage) {
    ctx.save()
    ctx.beginPath()
    ctx.arc(size / 2, size / 2, innerRadius, 0, Math.PI * 2)
    ctx.clip()

    const rect = computeImageDrawRect(userImage, size, scale, offset)
    ctx.drawImage(userImage, rect.x, rect.y, rect.width, rect.height)
    ctx.restore()
  }

  if (frameImage) {
    ctx.drawImage(frameImage, 0, 0, size, size)
  } else if (frame.gradient) {
    const gradient = createGradient(ctx, frame, size)
    if (gradient) {
      ctx.fillStyle = gradient
      ctx.beginPath()
      ctx.arc(size / 2, size / 2, outerRadius, 0, Math.PI * 2)
      ctx.arc(size / 2, size / 2, innerRadius, 0, Math.PI * 2, true)
      ctx.fill()
    }
  }

  ctx.restore()
}

/** Draws a frame thumbnail: a grey disc with the frame image or gradient ring. */
export function drawFramePreview(canvas: HTMLCanvasElement, frame: Frame) {
  const ctx = canvas.getContext("2d")
  if (!ctx) return

  const size = PREVIEW_SIZE
  const outerRadius = size / 2
  const innerRadius = outerRadius * PREVIEW_INNER_RADIUS_RATIO

  canvas.width = size
  canvas.height = size
  ctx.clearRect(0, 0, size, size)

  ctx.beginPath()
  ctx.arc(outerRadius, outerRadius, innerRadius, 0, Math.PI * 2)
  ctx.fillStyle = PREVIEW_PLACEHOLDER_COLOR
  ctx.fill()

  if (frame.imageSrc) {
    const img = new Image()
    img.onload = () => ctx.drawImage(img, 0, 0, size, size)
    img.src = frame.imageSrc
  } else if (frame.gradient) {
    const gradient = createGradient(ctx, frame, size)
    if (!gradient) return
    ctx.beginPath()
    ctx.arc(outerRadius, outerRadius, outerRadius, 0, Math.PI * 2)
    ctx.arc(outerRadius, outerRadius, innerRadius, 0, Math.PI * 2, true)
    ctx.fillStyle = gradient
    ctx.fill()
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
  if (isMobileUserAgent(userAgent)) {
    openImageForLongPressSave(canvas.toDataURL("image/png", 1.0))
  } else {
    const link = document.createElement("a")
    link.download = `profile-${frameId}.png`
    link.href = canvas.toDataURL("image/png", 1.0)
    link.click()
  }
}

function openImageForLongPressSave(dataUrl: string) {
  const newWindow = window.open()
  if (!newWindow) return

  newWindow.document.write(`
          <html>
            <head><title>Download Profile Picture</title></head>
            <body style="margin:0;padding:20px;text-align:center;background:#f5f5f5;">
              <h2>Your Profile Picture</h2>
              <img src="${dataUrl}" style="max-width:100%;border-radius:50%;box-shadow:0 4px 12px rgba(0,0,0,0.15);" />
              <br><br>
              <p>Long press the image above to save it to your device.</p>
              <button onclick="window.close()" style="padding:10px 20px;background:#007bff;color:white;border:none;border-radius:5px;cursor:pointer;">Close</button>
            </body>
          </html>
        `)
}
