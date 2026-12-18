import type { ComponentType } from "react"

export type SharePlatform = "facebook" | "x" | "linkedin" | "telegram" | "native"

/** A platform with its own share page; "native" opens the device's share sheet instead. */
export type ShareLinkPlatform = Exclude<SharePlatform, "native">

/** Result of the native button's fallback when the browser has no share sheet. */
export type CopyLinkStatus = "idle" | "copied" | "failed"

export type ShareButtonDisplay = "icon" | "label" | "icon-label"

/** What a share button shows: its text, its icon, and its name for tooltips and screen readers. */
export interface ShareButtonContent {
  /** Visible text, such as "Facebook". */
  label: string
  /** Accessible name and tooltip of the icon-only button, such as "Share on Facebook". */
  actionLabel: string
  icon: ComponentType<{ className?: string }>
}

export interface SharePlatformConfig extends ShareButtonContent {
  /** Background and text color classes; each must stay readable in light and dark mode. */
  colorClassName: string
}

export interface SocialShareProps {
  /** Defaults to the page the visitor is on when they click. */
  url?: string
  title?: string
  description?: string
  className?: string
  platforms?: SharePlatform[]
  display?: ShareButtonDisplay
  onShare?: (platform: SharePlatform) => void
  onError?: (platform: SharePlatform, error: unknown) => void
}
