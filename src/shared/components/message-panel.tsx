import type { ReactNode } from "react"

/** Classes for the full-width call-to-action under a MessagePanel's text. */
export const MESSAGE_PANEL_ACTION_CLASS = "mx-auto mt-4 flex w-full items-center justify-center rounded-full bg-blue-600 p-4 tracking-wide text-white hover:opacity-90"

/** A centred card for whole-page messages such as "not found" or an error. */
export function MessagePanel({ title, message, action }: { title: string; message: string; action: ReactNode }) {
  return (
    <div className="mx-auto my-4 flex max-w-xl flex-col rounded-lg border border-neutral-200 bg-white p-8 md:p-12 dark:border-neutral-800 dark:bg-black">
      <h2 className="text-xl font-bold">{title}</h2>
      <p className="my-2">{message}</p>
      {action}
    </div>
  )
}
