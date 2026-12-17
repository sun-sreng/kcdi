import { Link } from "@tanstack/react-router"

import { Container } from "@/shared/components/container"
import { KCDIIcon } from "@/shared/components/icons/kcdi-icon"
import { useScroll } from "@/shared/hooks/use-scroll"
import { cn } from "@/shared/utils/cn"

import { Navigation } from "./navigation"

export function SiteHeader() {
  const isScrolled = useScroll(20)

  return (
    <header
      className={cn(
        "sticky top-0 z-10 h-14 border-b border-border backdrop-blur-sm transition-shadow duration-300",
        isScrolled ? "bg-background/95 shadow-sm" : "bg-background/80"
      )}
    >
      <Container size="2xl" className="flex h-full items-center justify-between">
        <Link to="/" className="flex items-center gap-2 text-sm font-medium transition-opacity hover:opacity-80">
          <KCDIIcon className="h-6 w-auto text-primary" />
          <span className="sr-only">KCDI</span>
        </Link>
        <Navigation />
      </Container>
    </header>
  )
}
