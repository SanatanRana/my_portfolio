import type { Metadata } from "next";
import { FileText } from "lucide-react";
import { profileData } from "@/data/profile";
import { Container, SectionWrapper } from "@/components/layout/Container";
import { Badge } from "@/components/ui/Primitives";

export const metadata: Metadata = {
  title: "Terms and Conditions",
  description: "Terms and Conditions for using sanatanrana.me.",
  alternates: { canonical: "/terms" },
};

export default function TermsPage() {
  return (
    <SectionWrapper surface="primary">
      <Container>
        <div className="mx-auto max-w-3xl">
          <Badge variant="accent">
            <FileText className="h-3.5 w-3.5" />
            <span>Legal</span>
          </Badge>
          <h1 className="mt-4 text-4xl font-bold tracking-tight text-white">
            Terms &amp; Conditions
          </h1>
          <p className="mt-2 text-xs text-[#A1A1AA]">
            Last updated: December 2026
          </p>

          <div className="glass-surface mt-8 space-y-6 rounded-3xl p-6 text-sm leading-relaxed text-[#A1A1AA] sm:p-8 sm:text-base">
            <section>
              <h2 className="text-lg font-bold text-white">
                1. Purpose of This Website
              </h2>
              <p className="mt-2">
                All materials published on {profileData.domain} are provided for
                informational, educational, and portfolio showcase purposes
                regarding {profileData.name}&apos;s work and writing.
              </p>
            </section>

            <section>
              <h2 className="text-lg font-bold text-white">
                2. Intellectual Property
              </h2>
              <p className="mt-2">
                Original articles, branding, and custom project descriptions are
                the property of {profileData.name} unless otherwise specified by
                open-source repository licenses.
              </p>
            </section>

            <section>
              <h2 className="text-lg font-bold text-white">
                3. No Warranties
              </h2>
              <p className="mt-2">
                Code examples and articles are shared in good faith without
                warranty of any kind. External project deployments are subject to
                availability.
              </p>
            </section>
          </div>
        </div>
      </Container>
    </SectionWrapper>
  );
}
