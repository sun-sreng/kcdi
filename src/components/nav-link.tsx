import { Link, useLocation, type LinkProps } from "@tanstack/react-router"

import { cn } from "@gmana/utils"

interface NavLinkProps {
  to: LinkProps["to"]
  children: React.ReactNode
  className?: string
}

export function NavLink({ to, children, className }: NavLinkProps) {
  const pathname = useLocation({ select: (location) => location.pathname })
  const isActive = pathname === to

  return (
    <Link
      to={to}
      className={cn(
        "group relative text-sm font-medium transition-colors",
        "focus:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
        isActive
          ? "text-primary"
          : "text-muted-foreground hover:text-foreground",
        className
      )}
    >
      {children}
      <span
        className={cn(
          "absolute -bottom-1 left-0 h-0.5 bg-primary transition-all duration-200 ease-in-out",
          isActive ? "w-full" : "w-0 group-hover:w-full"
        )}
      />
    </Link>
  )
}
