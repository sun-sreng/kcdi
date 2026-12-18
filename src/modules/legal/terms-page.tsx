import { Container } from "@gmana/ui/components/container"
import { AlertTriangle, Calendar, CheckCircle, FileText, Shield, Users } from "lucide-react"

import { BulletList, LegalContactSection, LegalItem, LegalPageHeader, LegalSection } from "./legal-components"

export function TermsPage() {
  return (
    <Container className="max-w-(--breakpoint-2xl) py-20">
      <LegalPageHeader icon={FileText} title="Terms of Service" intro="Please read these terms carefully before using our profile frame creation service." />

      <LegalSection icon={CheckCircle} title="Acceptance of Terms">
        <p className="text-muted-foreground">
          By accessing and using KCDI (Khmer Can Do It), you accept and agree to be bound by the terms and provision of this agreement. If you do not agree to abide by the above,
          please do not use this service.
        </p>
      </LegalSection>

      <LegalSection title="Service Description">
        <p className="text-muted-foreground">
          KCDI provides a web-based platform for creating personalized profile frames that celebrate Khmer culture and heritage. Our service allows users to:
        </p>
        <BulletList
          items={[
            "Upload and customize profile pictures with cultural frames",
            "Download high-quality profile images",
            "Access a collection of Khmer-inspired frame designs",
            "Share creations on social media platforms",
          ]}
        />
      </LegalSection>

      <LegalSection icon={Users} title="User Responsibilities">
        <LegalItem title="Appropriate Use">
          You agree to use our service only for lawful purposes and in a way that does not infringe the rights of, restrict, or inhibit anyone else&apos;s use and enjoyment of the
          service.
        </LegalItem>
        <LegalItem title="Content Ownership">
          You retain full ownership of any images you upload. You must have the right to use any images you upload and must not violate any third-party rights.
        </LegalItem>
        <LegalItem title="Respectful Behavior">
          We celebrate Khmer culture and expect all users to respect cultural traditions and values. Any content that is offensive, discriminatory, or disrespectful to Khmer
          culture will not be tolerated.
        </LegalItem>
      </LegalSection>

      <LegalSection icon={Shield} title="Intellectual Property">
        <LegalItem title="Your Content">
          You retain all rights to your uploaded images. We do not claim ownership of your personal photos and do not store them on our servers.
        </LegalItem>
        <LegalItem title="Our Content">
          The KCDI platform, including frame designs, software, and website content, is owned by us and protected by copyright and other intellectual property laws.
        </LegalItem>
        <LegalItem title="Cultural Designs">
          Our frame designs are inspired by Khmer cultural elements and are created to celebrate and honor Cambodian heritage. These designs are our intellectual property.
        </LegalItem>
      </LegalSection>

      <LegalSection title="Privacy and Data Protection">
        <p className="text-muted-foreground">
          Your privacy is important to us. Our data collection and usage practices are detailed in our Privacy Policy, which is incorporated into these terms by reference.
        </p>
        <BulletList
          small
          items={[
            "Images are processed locally in your browser",
            "No personal photos are stored on our servers",
            "Usage data is anonymized for service improvement",
            "We do not share your personal information with third parties",
          ]}
        />
      </LegalSection>

      <LegalSection icon={AlertTriangle} title="Prohibited Uses">
        <p className="text-muted-foreground">You may not use our service to:</p>
        <BulletList
          small
          items={[
            "Upload content that violates any applicable laws or regulations",
            "Infringe on intellectual property rights of others",
            "Upload malicious software or attempt to harm our systems",
            "Use the service for commercial purposes without permission",
            "Create content that is offensive or disrespectful to Khmer culture",
            "Attempt to reverse engineer or copy our technology",
          ]}
        />
      </LegalSection>

      <LegalSection title="Service Availability">
        <p className="text-muted-foreground">
          We strive to provide reliable service but cannot guarantee uninterrupted availability. We may temporarily suspend the service for maintenance, updates, or technical
          issues. We are not liable for any damages resulting from service interruptions.
        </p>
      </LegalSection>

      <LegalSection title="Limitation of Liability">
        <p className="text-muted-foreground">
          KCDI is provided &quot;as is&quot; without warranties of any kind. We are not liable for any damages arising from the use of our service, including but not limited to
          data loss, system failures, or any indirect, incidental, or consequential damages.
        </p>
      </LegalSection>

      <LegalSection title="Termination">
        <p className="text-muted-foreground">
          We may terminate or suspend access to our service immediately, without prior notice, for any reason, including breach of these terms. Upon termination, your right to use
          the service will cease immediately.
        </p>
      </LegalSection>

      <LegalSection icon={Calendar} title="Changes to Terms">
        <p className="text-muted-foreground">
          We reserve the right to modify these terms at any time. We will notify users of significant changes by updating the &quot;Last updated&quot; date. Continued use of the
          service after changes constitutes acceptance of the new terms.
        </p>
      </LegalSection>

      <LegalSection title="Governing Law">
        <p className="text-muted-foreground">
          These terms are governed by and construed in accordance with the laws of the Kingdom of Cambodia. Any disputes arising from these terms or the use of our service will be
          resolved in the courts of the Kingdom of Cambodia.
        </p>
      </LegalSection>

      <LegalContactSection intro="If you have any questions about these terms of service, please contact us:" />
    </Container>
  )
}
