import { Link } from "@tanstack/react-router"
import { Container } from "@gmana/ui/components/container"
import { cn } from "cn"

import { KCDIIcon } from "@/shared/components/icons/kcdi-icon"
import { useIsScrolled } from "@/shared/hooks/use-is-scrolled"
import { SITE_NAME } from "@/shared/site-config"

import { Navigation } from "./navigation"

export function SiteHeader() {
  const isScrolled = useIsScrolled()

  return (
    <header
      className={cn(
        "sticky top-0 z-10 h-14 border-b border-border backdrop-blur-sm transition-shadow duration-300",
        isScrolled ? "bg-background/95 shadow-sm" : "bg-background/80"
      )}
    >
      <Container className="flex h-full max-w-(--breakpoint-2xl) items-center justify-between">
        <Link to="/" className="flex items-center gap-2 text-sm font-medium transition-opacity hover:opacity-80">
          <KCDIIcon className="h-6 w-auto text-primary" />
          <span className="sr-only">{SITE_NAME}</span>
        </Link>
        <Navigation />
      </Container>
    </header>
  )
}
