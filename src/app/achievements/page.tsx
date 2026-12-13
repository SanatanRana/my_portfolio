import type { Metadata } from "next";
import { Award } from "lucide-react";
import { achievementsData } from "@/data/achievements";
import { Container, SectionWrapper } from "@/components/layout/Container";
import { Badge } from "@/components/ui/Primitives";
import { AchievementsClient } from "@/components/sections/AchievementsClient";

export const metadata: Metadata = {
  title: "Achievements",
  description:
    "Academic milestones, NCC certificates, technical certifications, and project milestones of Sanatan Rana.",
  alternates: { canonical: "/achievements" },
};

export default function AchievementsPage() {
  return (
    <SectionWrapper surface="primary">
      <Container>
        <div className="max-w-3xl">
          <Badge variant="accent">
            <Award className="h-3.5 w-3.5" />
            <span>Credentials &amp; Milestones</span>
          </Badge>
          <h1 className="mt-4 text-4xl font-bold tracking-tight text-white sm:text-5xl">
            Achievements &amp; Certifications
          </h1>
          <p className="mt-4 text-base leading-relaxed text-[#A1A1AA] sm:text-lg">
            Verified academic results, engineering deployment milestones, and
            ready slots for your NCC and technical certificates.
          </p>
        </div>

        <div className="mt-10">
          <AchievementsClient items={achievementsData} />
        </div>
      </Container>
    </SectionWrapper>
  );
}
