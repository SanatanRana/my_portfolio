import type { Metadata } from "next";
import { Briefcase, Sparkles } from "lucide-react";
import { businessVentures } from "@/data/business";
import { Container, SectionWrapper } from "@/components/layout/Container";
import { Badge } from "@/components/ui/Primitives";
import { BusinessCard } from "@/components/cards/BusinessCard";
import { Button } from "@/components/ui/Button";
import { RevealOnScroll } from "@/components/animations/MotionPrimitives";

export const metadata: Metadata = {
  title: "Business & Ventures",
  description:
    "Entrepreneurial ideas, startup projects, business experiments, and future ventures explored by Sanatan Rana.",
  alternates: { canonical: "/business" },
};

export default function BusinessPage() {
  return (
    <SectionWrapper surface="primary">
      <Container>
        <div className="max-w-3xl">
          <Badge variant="accent">
            <Briefcase className="h-3.5 w-3.5" />
            <span>Entrepreneurial Showcase</span>
          </Badge>
          <h1 className="mt-4 text-4xl font-bold tracking-tight text-white sm:text-5xl">
            Turning Ideas Into Opportunities.
          </h1>
          <p className="mt-4 text-base leading-relaxed text-[#A1A1AA] sm:text-lg">
            Exploring the intersection of software engineering, product
            creation, and entrepreneurship. Below are sample framework slots
            ready for live ventures as they launch—no invented metrics or fake
            businesses.
          </p>
        </div>

        {businessVentures.length === 0 ? (
          <div className="glass-surface mt-12 rounded-3xl p-12 text-center">
            <Sparkles className="mx-auto h-10 w-10 text-[#C4B5FD]" />
            <h2 className="mt-4 text-2xl font-bold text-white">
              Ventures Coming Soon
            </h2>
            <p className="mx-auto mt-2 max-w-lg text-sm text-[#A1A1AA]">
              This space is ready for upcoming startup projects, products, and
              business experiments. Add entries in{" "}
              <code className="text-[#C4B5FD]">src/data/business.ts</code>.
            </p>
            <div className="mt-6">
              <Button href="/contact" variant="primary">
                Collaborate on an Idea
              </Button>
            </div>
          </div>
        ) : (
          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {businessVentures.map((venture, idx) => (
              <RevealOnScroll key={venture.slug} delay={idx * 0.08}>
                <BusinessCard venture={venture} />
              </RevealOnScroll>
            ))}
          </div>
        )}
      </Container>
    </SectionWrapper>
  );
}
