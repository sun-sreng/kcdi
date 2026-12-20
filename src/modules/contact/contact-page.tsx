import { Button, buttonVariants } from "@gmana/ui/components/button"
import { Card, CardContent, CardHeader, CardTitle } from "@gmana/ui/components/card"
import { Container } from "@gmana/ui/components/container"
import { Heart, Mail, MapPin, MessageSquare, Phone } from "lucide-react"

import type { ContactChannel, ContactContent } from "./contact-content-schema"
import { ContactForm } from "./contact-form"

const CHANNEL_ICONS: Record<ContactChannel["type"], typeof Mail> = {
  email: Mail,
  phone: Phone,
  address: MapPin,
}

export function ContactPage({ content }: { content: ContactContent }) {
  const { copy, channels, topics, social } = content

  return (
    <Container className="max-w-(--breakpoint-2xl)">
      <div className="mb-12 text-center">
        <div className="mb-4 flex items-center justify-center gap-3">
          <MessageSquare className="h-8 w-8 text-primary" />
          <h1 className="text-4xl font-bold text-foreground">{copy.title}</h1>
        </div>
        <p className="mx-auto max-w-2xl text-xl text-muted-foreground">{copy.intro}</p>
      </div>

      <div className="grid gap-5 lg:grid-cols-2">
        <ContactForm />

        <div className="space-y-3">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-2xl">
                <Mail className="h-6 w-6 text-primary" />
                {copy.channelsTitle}
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {channels.map((channel) => {
                const Icon = CHANNEL_ICONS[channel.type]
                return (
                  <div key={`${channel.type}-${channel.value}`} className="flex items-start gap-3">
                    <Icon className="mt-0.5 h-5 w-5 text-primary" />
                    <div>
                      <h3 className="font-semibold">{channel.label}</h3>
                      <p className="text-muted-foreground">{channel.value}</p>
                      {channel.note ? <p className="text-sm text-muted-foreground">{channel.note}</p> : null}
                    </div>
                  </div>
                )
              })}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-xl">{copy.topicsTitle}</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-3">
                {topics.map((topic) => (
                  <div key={topic.title} className="flex items-center gap-3 rounded-lg bg-muted/50 p-3">
                    <div className="h-2 w-2 rounded-full bg-primary"></div>
                    <div>
                      <h4 className="font-medium">{topic.title}</h4>
                      <p className="text-sm text-muted-foreground">{topic.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-xl">{copy.faqTitle}</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="mb-4 text-muted-foreground">{copy.faqText}</p>
              <Button variant="outline" className="w-full">
                {copy.faqButton}
              </Button>
            </CardContent>
          </Card>

          {social.length > 0 && (
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-xl">
                  <Heart className="h-5 w-5 text-primary" />
                  {copy.communityTitle}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="mb-4 text-muted-foreground">{copy.communityText}</p>
                <div className="flex gap-2">
                  {social.map((link) =>
                    link.url ? (
                      <a
                        key={link.label}
                        href={link.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={buttonVariants({ variant: "outline", size: "sm", className: "flex-1" })}
                      >
                        {link.label}
                      </a>
                    ) : (
                      <Button key={link.label} variant="outline" size="sm" className="flex-1">
                        {link.label}
                      </Button>
                    )
                  )}
                </div>
              </CardContent>
            </Card>
          )}
        </div>
      </div>

      <Card className="mt-12">
        <CardContent>
          <div className="text-center">
            <h3 className="mb-2 text-lg font-semibold">{copy.responseTimeTitle}</h3>
            <p className="text-muted-foreground">{copy.responseTimeText}</p>
          </div>
        </CardContent>
      </Card>
    </Container>
  )
}
