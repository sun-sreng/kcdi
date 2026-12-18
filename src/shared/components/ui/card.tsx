import type * as React from "react"
import { mergeProps } from "@base-ui/react/merge-props"
import { useRender } from "@base-ui/react/use-render"
import { cn } from "cn"

/** Builds a card part: a div by default, replaceable through Base UI's `render` prop. */
function createCardPart(displayName: string, slot: string, baseClassName: string) {
  function CardPart({ className, render, ...props }: useRender.ComponentProps<"div">): React.ReactElement {
    const defaultProps = { className: cn(baseClassName, className), "data-slot": slot }
    return useRender({
      defaultTagName: "div",
      props: mergeProps<"div">(defaultProps, props),
      render,
    })
  }
  CardPart.displayName = displayName
  return CardPart
}

export const Card = createCardPart(
  "Card",
  "card",
  "relative flex flex-col rounded-2xl border bg-card not-dark:bg-clip-padding text-card-foreground shadow-xs/5 before:pointer-events-none before:absolute before:inset-0 before:rounded-[calc(var(--radius-2xl)-1px)] before:shadow-[0_1px_--theme(--color-black/4%)] dark:before:shadow-[0_-1px_--theme(--color-white/6%)]"
)
export const CardFrame = createCardPart(
  "CardFrame",
  "card-frame",
  "relative flex flex-col rounded-2xl border bg-card not-dark:bg-clip-padding text-card-foreground shadow-xs/5 [--clip-bottom:-1rem] [--clip-top:-1rem] before:pointer-events-none before:absolute before:inset-0 before:rounded-[calc(var(--radius-2xl)-1px)] before:bg-muted/72 before:shadow-[0_1px_--theme(--color-black/4%)] has-data-[slot=table-container]:overflow-hidden *:data-[slot=card]:-m-px *:data-[slot=table-container]:-m-px *:data-[slot=table-container]:w-[calc(100%+2px)] *:not-first:data-[slot=card]:rounded-t-xl *:not-last:data-[slot=card]:rounded-b-xl *:data-[slot=card]:bg-clip-padding *:data-[slot=card]:shadow-none *:data-[slot=card]:before:hidden *:not-first:data-[slot=card]:before:rounded-t-[calc(var(--radius-xl)-1px)] *:not-last:data-[slot=card]:before:rounded-b-[calc(var(--radius-xl)-1px)] dark:before:shadow-[0_-1px_--theme(--color-white/6%)] *:data-[slot=card]:[clip-path:inset(var(--clip-top)_1px_var(--clip-bottom)_1px_round_calc(var(--radius-2xl)-1px))] *:data-[slot=card]:last:[--clip-bottom:1px] *:data-[slot=card]:first:[--clip-top:1px]"
)
export const CardFrameHeader = createCardPart(
  "CardFrameHeader",
  "card-frame-header",
  "relative flex grid auto-rows-min grid-rows-[auto_auto] flex-col items-start gap-x-4 px-6 py-4 has-data-[slot=card-frame-action]:grid-cols-[1fr_auto]"
)
export const CardFrameTitle = createCardPart("CardFrameTitle", "card-frame-title", "self-center font-semibold text-sm")
export const CardFrameDescription = createCardPart("CardFrameDescription", "card-frame-description", "self-center text-muted-foreground text-sm")
export const CardFrameAction = createCardPart("CardFrameAction", "card-frame-action", "col-start-2 nth-3:row-span-2 nth-3:row-start-1 inline-flex self-center justify-self-end")
export const CardFrameFooter = createCardPart("CardFrameFooter", "card-frame-footer", "px-6 py-4")
export const CardHeader = createCardPart(
  "CardHeader",
  "card-header",
  "grid auto-rows-min grid-rows-[auto_auto] items-start gap-1.5 p-6 in-[[data-slot=card]:has(>[data-slot=card-panel])]:pb-4 has-data-[slot=card-action]:grid-cols-[1fr_auto]"
)
export const CardTitle = createCardPart("CardTitle", "card-title", "font-semibold text-lg leading-none")
export const CardDescription = createCardPart("CardDescription", "card-description", "text-muted-foreground text-sm")
export const CardAction = createCardPart("CardAction", "card-action", "col-start-2 row-span-2 row-start-1 inline-flex self-start justify-self-end")
export const CardPanel = createCardPart(
  "CardPanel",
  "card-panel",
  "flex-1 p-6 in-[[data-slot=card]:has(>[data-slot=card-header]:not(.border-b))]:pt-0 in-[[data-slot=card]:has(>[data-slot=card-footer]:not(.border-t))]:pb-0"
)
export const CardFooter = createCardPart("CardFooter", "card-footer", "flex items-center p-6 in-[[data-slot=card]:has(>[data-slot=card-panel])]:pt-4")

export { CardPanel as CardContent }
