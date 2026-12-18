import { Link } from "@tanstack/react-router"
import { Container } from "@gmana/ui/components/container"
import { Heart } from "lucide-react"

import { KCDIIcon } from "@/shared/components/icons/kcdi-icon"
import { SocialShare } from "@/shared/components/social-share/social-share"
import { SITE_NAME, SITE_TAGLINE } from "@/shared/site-config"

const QUICK_LINKS = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/contact", label: "Contact" },
] as const

const LEGAL_LINKS = [
  { to: "/privacy", label: "Privacy Policy" },
  { to: "/terms", label: "Terms of Service" },
] as const

export function SiteFooter() {
  return (
    <footer className="border-t border-border bg-muted/30">
      <Container className="max-w-(--breakpoint-2xl) py-12">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-4">
          <div className="md:col-span-2">
            <div className="mb-4 flex items-center gap-2">
              <KCDIIcon className="h-6 w-auto text-primary" />
              <span className="text-lg font-bold">{SITE_NAME}</span>
            </div>
            <p className="mb-4 max-w-md text-muted-foreground">{SITE_TAGLINE}. Celebrate your Khmer heritage with beautiful, customizable designs.</p>
            <div className="flex items-center gap-4 text-sm text-muted-foreground">
              <div className="flex items-center gap-2">
                <Heart className="h-4 w-4 text-red-500" />
                <span>Made with Khmer Pride</span>
              </div>
            </div>
          </div>

          <div>
            <h3 className="mb-4 font-semibold">Quick Links</h3>
            <ul className="space-y-2 text-sm">
              {QUICK_LINKS.map(({ to, label }) => (
                <li key={to}>
                  <Link to={to} className="text-muted-foreground transition-colors hover:text-foreground">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="mb-4 font-semibold">Connect</h3>
            <div className="flex gap-3">
              <SocialShare display="icon" />
            </div>
          </div>
        </div>

        <div className="mt-8 flex flex-col items-center justify-between gap-4 border-t border-border pt-8 md:flex-row">
          <p className="text-sm text-muted-foreground">
            © {new Date().getFullYear()} {SITE_NAME}. All rights reserved.
          </p>
          <div className="flex items-center gap-6 text-sm text-muted-foreground">
            {LEGAL_LINKS.map(({ to, label }) => (
              <Link key={to} to={to} className="transition-colors hover:text-foreground">
                {label}
              </Link>
            ))}
          </div>
        </div>
      </Container>
    </footer>
  )
}
