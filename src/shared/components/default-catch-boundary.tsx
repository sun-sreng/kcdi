import type { ErrorComponentProps } from "@tanstack/react-router"

import { MESSAGE_PANEL_ACTION_CLASS, MessagePanel } from "./message-panel"

export function DefaultCatchBoundary({ reset }: ErrorComponentProps) {
  return (
    <MessagePanel
      title="Oh no!"
      message="There was an issue with our website. This could be a temporary issue, please try again."
      action={
        <button type="button" className={MESSAGE_PANEL_ACTION_CLASS} onClick={() => reset()}>
          Try Again
        </button>
      }
    />
  )
}
