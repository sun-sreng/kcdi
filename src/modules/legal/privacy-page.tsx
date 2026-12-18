import { Container } from "@gmana/ui/components/container"
import { Calendar, Eye, Lock, Shield, Users } from "lucide-react"

import { BulletList, LegalContactSection, LegalItem, LegalPageHeader, LegalSection } from "./legal-components"

export function PrivacyPage() {
  return (
    <Container className="max-w-(--breakpoint-2xl) py-20">
      <LegalPageHeader icon={Shield} title="Privacy Policy" intro="Your privacy is important to us. This policy explains how we collect, use, and protect your information." />

      <LegalSection icon={Eye} title="Information We Collect">
        <LegalItem title="Profile Images">
          When you upload photos to create profile frames, these images are processed on your device and are not stored on our servers. Your images remain private and are only used
          for the frame creation process.
        </LegalItem>
        <LegalItem title="Usage Data">
          We collect anonymous usage statistics to improve our service, including which frames are most popular, feature usage patterns, and technical performance metrics.
        </LegalItem>
        <LegalItem title="Device Information">
          We may collect basic device information such as browser type, operating system, and screen resolution to ensure optimal performance and compatibility.
        </LegalItem>
      </LegalSection>

      <LegalSection icon={Users} title="How We Use Your Information">
        <LegalItem title="Service Provision">To provide you with profile frame creation services, process your images, and deliver your customized frames.</LegalItem>
        <LegalItem title="Service Improvement">To analyze usage patterns and improve our platform, add new features, and enhance user experience.</LegalItem>
        <LegalItem title="Technical Support">To troubleshoot technical issues, ensure platform stability, and provide customer support.</LegalItem>
        <LegalItem title="Cultural Celebration">To understand which Khmer cultural elements and designs are most meaningful to our community.</LegalItem>
      </LegalSection>

      <LegalSection icon={Lock} title="Data Protection">
        <LegalItem title="Image Privacy">
          Your uploaded images are processed locally in your browser and are never transmitted to or stored on our servers. We cannot access, view, or store your personal photos.
        </LegalItem>
        <LegalItem title="Secure Processing">
          All image processing happens on your device using secure, client-side technologies. No image data leaves your browser during the frame creation process.
        </LegalItem>
        <LegalItem title="Data Retention">
          Since we don&apos;t store your images, there&apos;s no image data to retain. Usage statistics are anonymized and kept for service improvement purposes only.
        </LegalItem>
      </LegalSection>

      <LegalSection title="Third-Party Services">
        <p className="text-muted-foreground">
          We may use third-party services for analytics and performance monitoring. These services collect anonymous usage data and do not have access to your personal images.
        </p>
        <BulletList
          small
          items={["Analytics services to understand platform usage", "Performance monitoring to ensure service reliability", "Content delivery networks for fast loading"]}
        />
      </LegalSection>

      <LegalSection title="Your Rights">
        <LegalItem title="Access and Control">
          Since we don&apos;t store your personal images, there&apos;s no personal data to access or delete. You have full control over your images at all times.
        </LegalItem>
        <LegalItem title="Opt-Out">You can disable analytics tracking in your browser settings if you prefer not to contribute to usage statistics.</LegalItem>
        <LegalItem title="Contact Us">If you have any questions about this privacy policy or our data practices, please contact us.</LegalItem>
      </LegalSection>

      <LegalSection icon={Calendar} title="Updates to This Policy">
        <p className="text-muted-foreground">
          We may update this privacy policy from time to time to reflect changes in our practices or for legal reasons. We will notify users of any material changes by updating the
          &quot;Last updated&quot; date at the top of this policy.
        </p>
      </LegalSection>

      <LegalContactSection intro="If you have any questions about this privacy policy or our data practices, please contact us:" />
    </Container>
  )
}
