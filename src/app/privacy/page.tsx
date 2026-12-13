import type { Metadata } from "next";
import { Shield } from "lucide-react";
import { profileData } from "@/data/profile";
import { Container, SectionWrapper } from "@/components/layout/Container";
import { Badge } from "@/components/ui/Primitives";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "Privacy Policy for sanatanrana.me — Sanatan Rana personal brand and portfolio.",
  alternates: { canonical: "/privacy" },
};

export default function PrivacyPage() {
  return (
    <SectionWrapper surface="primary">
      <Container>
        <div className="mx-auto max-w-3xl">
          <Badge variant="accent">
            <Shield className="h-3.5 w-3.5" />
            <span>Legal</span>
          </Badge>
          <h1 className="mt-4 text-4xl font-bold tracking-tight text-white">
            Privacy Policy
          </h1>
          <p className="mt-2 text-xs text-[#A1A1AA]">
            Last updated: December 2026
          </p>

          <div className="glass-surface mt-8 space-y-6 rounded-3xl p-6 text-sm leading-relaxed text-[#A1A1AA] sm:p-8 sm:text-base">
            <section>
              <h2 className="text-lg font-bold text-white">
                1. Information Collection
              </h2>
              <p className="mt-2">
                {profileData.domain} is a personal branding and portfolio
                website for {profileData.name}. It does not require user
                accounts, does not store visitor profiles in a database, and
                does not collect unnecessary personal data.
              </p>
            </section>

            <section>
              <h2 className="text-lg font-bold text-white">
                2. Contact Submissions
              </h2>
              <p className="mt-2">
                When you use the contact form, your name, email address, and
                message are transmitted solely to respond to your inquiry—either
                via your local email client (mailto) or an optionally configured
                form relay (such as Web3Forms).
              </p>
            </section>

            <section>
              <h2 className="text-lg font-bold text-white">
                3. External Links
              </h2>
              <p className="mt-2">
                This website links to external platforms (such as YouTube or live
                project subdomains). Those services operate under their own
                respective privacy policies.
              </p>
            </section>
          </div>
        </div>
      </Container>
    </SectionWrapper>
  );
}
