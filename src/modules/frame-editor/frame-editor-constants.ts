import type { Frame } from "./frame-editor-type"

export const FRAMES: Frame[] = [
  {
    id: "cambodia-defense",
    name: "Defense",
    imageSrc: "/frames/cambodia-defense-frame.png",
  },
  {
    id: "pride",
    name: "Pride",
    gradient: {
      type: "linear",
      stops: [
        { offset: 0, color: "#e40303" },
        { offset: 0.16, color: "#ff8c00" },
        { offset: 0.33, color: "#ffed00" },
        { offset: 0.5, color: "#008018" },
        { offset: 0.66, color: "#004cff" },
        { offset: 1, color: "#732982" },
      ],
    },
  },
  {
    id: "birthday",
    name: "Birthday",
    gradient: {
      type: "radial",
      stops: [
        { offset: 0, color: "#ff6b6b" },
        { offset: 0.33, color: "#4ecdc4" },
        { offset: 0.66, color: "#45b7d1" },
        { offset: 1, color: "#f9ca24" },
      ],
    },
  },
  {
    id: "christmas",
    name: "Christmas",
    gradient: {
      type: "linear",
      stops: [
        { offset: 0, color: "#c41e3a" },
        { offset: 0.5, color: "#2d5a3d" },
        { offset: 1, color: "#c41e3a" },
      ],
    },
  },
]

/** Side length, in pixels, of the exported profile picture. */
export const CANVAS_SIZE = 500
/** Inner edge of the frame ring on the export canvas, as a fraction of the radius. */
export const CANVAS_INNER_RADIUS_RATIO = 0.9

/** Side length, in pixels, of a frame thumbnail in the selector. */
export const PREVIEW_SIZE = 80
/** Inner edge of the frame ring on a thumbnail, as a fraction of the radius. */
export const PREVIEW_INNER_RADIUS_RATIO = 0.8
export const PREVIEW_PLACEHOLDER_COLOR = "#e5e7eb"

export const MIN_SCALE = 0.2
export const MAX_SCALE = 3
export const SCALE_STEP = 0.01
/** Scale change per pixel of wheel delta. */
export const WHEEL_ZOOM_FACTOR = 0.001

export const MOBILE_USER_AGENT_PATTERN = /Android|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i

/** Scale change for one press of a zoom button or the +/- keys. */
export const ZOOM_BUTTON_STEP = 0.1
/** Canvas pixels moved by one arrow-key press. */
export const KEYBOARD_PAN_STEP = 10
/** How many times further an arrow-key press moves while Shift is held. */
export const KEYBOARD_PAN_FAST_MULTIPLIER = 5

/** Shown when the chosen file is not an image. */
export const getNotAnImageError = (fileName: string) => `"${fileName}" isn't an image. Choose a JPG, PNG or WebP photo.`
/** Shown when an image file can't be decoded. */
export const UNREADABLE_IMAGE_ERROR = "We couldn't read that image. It may be damaged or in an unsupported format; try another photo."
