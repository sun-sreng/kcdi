export interface FrameGradient {
  type: "linear" | "radial"
  stops: { offset: number; color: string }[]
}

export interface Frame {
  id: string
  name: string
  imageSrc?: string
  gradient?: FrameGradient
}

export interface Point {
  x: number
  y: number
}

export interface DrawRect {
  x: number
  y: number
  width: number
  height: number
}
