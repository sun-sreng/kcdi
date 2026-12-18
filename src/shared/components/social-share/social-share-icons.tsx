import { ComponentType, ReactNode } from "react"
import { Send, Share } from "lucide-react"

import { IconProps } from "./social-share-type"

/**
 * lucide-react 1.x dropped its brand icons, so Facebook, LinkedIn and Twitter are
 * drawn here with the same outline paths and stroke style lucide used (ISC license).
 */
function OutlineIcon({ className, size = 24, children }: IconProps & { children: ReactNode }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      {children}
    </svg>
  )
}

export const ShareIcon: ComponentType<IconProps> = ({ className, size }) => <Share className={className} size={size} />
export const SendIcon: ComponentType<IconProps> = ({ className, size }) => <Send className={className} size={size} />

export const FacebookIcon: ComponentType<IconProps> = (props) => (
  <OutlineIcon {...props}>
    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
  </OutlineIcon>
)

export const LinkedinIcon: ComponentType<IconProps> = (props) => (
  <OutlineIcon {...props}>
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect width="4" height="12" x="2" y="9" />
    <circle cx="4" cy="4" r="2" />
  </OutlineIcon>
)

export const TwitterIcon: ComponentType<IconProps> = (props) => (
  <OutlineIcon {...props}>
    <path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z" />
  </OutlineIcon>
)
