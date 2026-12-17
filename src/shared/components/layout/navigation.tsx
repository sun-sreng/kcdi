import { ThemeToggle } from "@/shared/components/theme-toggle"
import { cn } from "@/shared/utils/cn"

import { GitHubLink } from "./github-link"
import { NavLink } from "./nav-link"

interface NavigationProps {
  className?: string
}

const navigationItems = [{ to: "/about", label: "About" }] as const

export function Navigation({ className }: NavigationProps) {
  return (
    <nav className={cn("flex items-center gap-3", className)} role="navigation">
      <GitHubLink />
      <ThemeToggle />
      {navigationItems.map(({ to, label }) => (
        <NavLink key={to} to={to}>
          {label}
        </NavLink>
      ))}
    </nav>
  )
}
