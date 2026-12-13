import type { Metadata } from "next";
import { Compass } from "lucide-react";
import { journeyMilestones } from "@/data/journey";
import { Container, SectionWrapper } from "@/components/layout/Container";
import { Badge } from "@/components/ui/Primitives";
import { Button } from "@/components/ui/Button";
import { TimelineItem } from "@/components/cards/TimelineItem";
import { RevealOnScroll } from "@/components/animations/MotionPrimitives";

export const metadata: Metadata = {
  title: "My Journey",
  description:
    "The academic, technical, and personal timeline of Sanatan Rana from 2019 through 2026 and beyond.",
  alternates: { canonical: "/journey" },
};

export default function JourneyPage() {
  return (
    <SectionWrapper surface="primary">
      <Container>
        <div className="mx-auto max-w-3xl">
          <RevealOnScroll>
            <Badge variant="accent">
              <Compass className="h-3.5 w-3.5" />
              <span>2019 — 2026 &amp; Beyond</span>
            </Badge>
            <h1 className="mt-4 text-4xl font-bold tracking-tight text-white sm:text-5xl">
              My Journey
            </h1>
            <p className="mt-4 text-base leading-relaxed text-[#A1A1AA] sm:text-lg">
              Every chapter—from foundational schooling in Waraseoni to B.Tech
              Computer Science in Bhopal, building full-stack systems, and
              exploring business—has built momentum for what comes next.
            </p>
          </RevealOnScroll>

          <div className="mt-12 space-y-8">
            {journeyMilestones.map((milestone, idx) => (
              <RevealOnScroll key={milestone.id} delay={idx * 0.06}>
                <TimelineItem milestone={milestone} />
              </RevealOnScroll>
            ))}
          </div>

          <div className="mt-14 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-white/10 bg-[#101020]/80 p-6">
            <div>
              <p className="text-sm font-semibold text-white">
                Want to see the academic credentials behind this timeline?
              </p>
              <p className="mt-1 text-xs text-[#A1A1AA]">
                View full degree details, board scores, and certificate slots.
              </p>
            </div>
            <Button href="/education" variant="primary" size="sm">
              View Education
            </Button>
          </div>
        </div>
      </Container>
    </SectionWrapper>
  );
}
