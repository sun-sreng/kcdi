import { Link } from "@tanstack/react-router"

import { MESSAGE_PANEL_ACTION_CLASS, MessagePanel } from "./message-panel"

export function NotFound() {
  return (
    <MessagePanel
      title="404: Page not found"
      message="The page you are looking for doesn't exist or has been moved."
      action={
        <Link to="/" className={MESSAGE_PANEL_ACTION_CLASS}>
          Go Home
        </Link>
      }
    />
  )
}
