import { Link } from "@tanstack/react-router"
import { Container } from "@gmana/ui/components/container"
import { Heart } from "lucide-react"

import { KCDIIcon } from "@/shared/components/icons/kcdi-icon"
import { SocialShare } from "@/shared/components/social-share/social-share"

export function SiteFooter() {
  return (
    <footer className="border-t border-border bg-muted/30">
      <Container className="max-w-(--breakpoint-2xl) py-12">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-4">
          <div className="md:col-span-2">
            <div className="mb-4 flex items-center gap-2">
              <KCDIIcon className="h-6 w-auto text-primary" />
              <span className="text-lg font-bold">KCDI</span>
            </div>
            <p className="mb-4 max-w-md text-muted-foreground">
              Khmer Can Do It - Empowering Cambodian creativity through personalized profile frames. Celebrate your Khmer heritage with beautiful, customizable designs.
            </p>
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
              <li>
                <Link to="/" className="text-muted-foreground transition-colors hover:text-foreground">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/about" className="text-muted-foreground transition-colors hover:text-foreground">
                  About
                </Link>
              </li>
              <li>
                <Link to="/contact" className="text-muted-foreground transition-colors hover:text-foreground">
                  Contact
                </Link>
              </li>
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
          <p className="text-sm text-muted-foreground">© {new Date().getFullYear()} KCDI. All rights reserved.</p>
          <div className="flex items-center gap-6 text-sm text-muted-foreground">
            <Link to="/privacy" className="transition-colors hover:text-foreground">
              Privacy Policy
            </Link>
            <Link to="/terms" className="transition-colors hover:text-foreground">
              Terms of Service
            </Link>
          </div>
        </div>
      </Container>
    </footer>
  )
}
