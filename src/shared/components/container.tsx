import type { ComponentProps } from "react"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/shared/utils/cn"

const containerVariants = cva("mx-auto w-full px-4", {
  variants: {
    size: {
      sm: "max-w-(--breakpoint-sm)",
      md: "max-w-(--breakpoint-md)",
      lg: "max-w-(--breakpoint-lg)",
      xl: "max-w-(--breakpoint-xl)",
      "2xl": "max-w-(--breakpoint-2xl)",
      full: "max-w-full",
    },
    center: {
      true: "flex items-center justify-center",
    },
  },
  defaultVariants: {
    size: "lg",
  },
})

type ContainerProps = ComponentProps<"div"> & VariantProps<typeof containerVariants>

/** Centers page content horizontally, with side padding and a maximum width per `size`. */
export function Container({ size, center, className, ...props }: ContainerProps) {
  return <div className={cn(containerVariants({ size, center }), className)} {...props} />
}
