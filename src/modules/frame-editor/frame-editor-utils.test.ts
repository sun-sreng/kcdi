import { describe, expect, it } from "vitest"

import { MAX_SCALE, MIN_SCALE } from "./frame-editor-constants"
import { buildLongPressSaveHtml } from "./frame-editor-functions"
import { clampScale, clampZoom, computeImageDrawRect, getDistance, getMidpoint, isImageFile, isMobileUserAgent } from "./frame-editor-utils"

const noOffset = { x: 0, y: 0 }

describe("computeImageDrawRect", () => {
  it("fills the canvas height with a landscape image and centres it horizontally", () => {
    expect(computeImageDrawRect({ width: 200, height: 100 }, 500, 1, noOffset)).toEqual({ x: -250, y: 0, width: 1000, height: 500 })
  })

  it("fills the canvas width with a portrait image and centres it vertically", () => {
    expect(computeImageDrawRect({ width: 100, height: 200 }, 500, 1, noOffset)).toEqual({ x: 0, y: -250, width: 500, height: 1000 })
  })

  it("fits a square image exactly", () => {
    expect(computeImageDrawRect({ width: 300, height: 300 }, 500, 1, noOffset)).toEqual({ x: 0, y: 0, width: 500, height: 500 })
  })

  it("applies zoom around the centre, then the pan offset", () => {
    expect(computeImageDrawRect({ width: 300, height: 300 }, 500, 2, { x: 10, y: -20 })).toEqual({ x: -240, y: -270, width: 1000, height: 1000 })
  })
})

describe("clampScale", () => {
  it("keeps the zoom between the limits", () => {
    expect(clampScale(0.2, 0.5, 3)).toBe(0.5)
    expect(clampScale(1.5, 0.5, 3)).toBe(1.5)
    expect(clampScale(9, 0.5, 3)).toBe(3)
  })
})

describe("clampZoom", () => {
  it("clamps to the editor's zoom limits", () => {
    expect(clampZoom(0)).toBe(MIN_SCALE)
    expect(clampZoom(1)).toBe(1)
    expect(clampZoom(100)).toBe(MAX_SCALE)
  })
})

describe("buildLongPressSaveHtml", () => {
  it("embeds the image so it can be long-pressed", () => {
    expect(buildLongPressSaveHtml("data:image/png;base64,AAA")).toContain('<img src="data:image/png;base64,AAA"')
  })
})

describe("isImageFile", () => {
  it("accepts images and rejects other files", () => {
    expect(isImageFile(new File([], "photo.png", { type: "image/png" }))).toBe(true)
    expect(isImageFile(new File([], "photo.heic", { type: "image/heic" }))).toBe(true)
    expect(isImageFile(new File([], "doc.pdf", { type: "application/pdf" }))).toBe(false)
    expect(isImageFile(new File([], "unknown"))).toBe(false)
  })
})

describe("isMobileUserAgent", () => {
  it("recognises phones and tablets", () => {
    expect(isMobileUserAgent("Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15")).toBe(true)
    expect(isMobileUserAgent("Mozilla/5.0 (Linux; Android 14; Pixel 8) AppleWebKit/537.36 Chrome/120 Mobile")).toBe(true)
    expect(isMobileUserAgent("Mozilla/5.0 (iPad; CPU OS 17_0 like Mac OS X)")).toBe(true)
  })

  it("treats desktop browsers as not mobile", () => {
    expect(isMobileUserAgent("Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/120 Safari/537.36")).toBe(false)
    expect(isMobileUserAgent("Mozilla/5.0 (Macintosh; Intel Mac OS X 14_0) AppleWebKit/605.1.15 Safari/605.1.15")).toBe(false)
  })
})

describe("getMidpoint", () => {
  it("returns the origin for no points", () => {
    expect(getMidpoint([])).toEqual({ x: 0, y: 0 })
  })

  it("averages two points", () => {
    expect(
      getMidpoint([
        { x: 0, y: 0 },
        { x: 10, y: 20 },
      ])
    ).toEqual({ x: 5, y: 10 })
  })
})

describe("getDistance", () => {
  it("measures the straight-line distance", () => {
    expect(getDistance({ x: 0, y: 0 }, { x: 3, y: 4 })).toBe(5)
  })
})
