import type { ReactNode } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@gmana/ui/components/card"
import type { LucideIcon } from "lucide-react"

import { LEGAL_CONTACT_DETAILS } from "./legal-constants"

/** Title, summary and "Last updated" line at the top of a legal page. */
export function LegalPageHeader({ icon: Icon, title, intro }: { icon: LucideIcon; title: string; intro: string }) {
  return (
    <div className="mb-12 text-center">
      <div className="mb-4 flex items-center justify-center gap-3">
        <Icon className="h-8 w-8 text-primary" />
        <h1 className="text-4xl font-bold text-foreground">{title}</h1>
      </div>
      <p className="mx-auto max-w-2xl text-xl text-muted-foreground">{intro}</p>
      <p className="mt-2 text-sm text-muted-foreground">Last updated: {new Date().toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" })}</p>
    </div>
  )
}

/** One card of a legal page, with an optional icon before its title. */
export function LegalSection({ icon: Icon, title, children }: { icon?: LucideIcon; title: string; children: ReactNode }) {
  return (
    <Card className="mb-8 last:mb-0">
      <CardHeader>
        <div className="flex items-center gap-3">
          {Icon && <Icon className="h-6 w-6 text-primary" />}
          <CardTitle className="text-2xl">{title}</CardTitle>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">{children}</CardContent>
    </Card>
  )
}

/** A titled paragraph inside a section. */
export function LegalItem({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div>
      <h3 className="mb-2 font-semibold">{title}</h3>
      <p className="text-muted-foreground">{children}</p>
    </div>
  )
}

/** A short bulleted list; `small` uses the smaller text size some sections use. */
export function BulletList({ items, small = false }: { items: readonly string[]; small?: boolean }) {
  return (
    <ul className={small ? "space-y-2 text-sm text-muted-foreground" : "space-y-2 text-muted-foreground"}>
      {items.map((item) => (
        <li key={item}>• {item}</li>
      ))}
    </ul>
  )
}

/** The closing "Contact Us" card shared by the legal pages. */
export function LegalContactSection({ intro }: { intro: string }) {
  return (
    <LegalSection title="Contact Us">
      <p className="text-muted-foreground">{intro}</p>
      <BulletList items={LEGAL_CONTACT_DETAILS} />
    </LegalSection>
  )
}
