import type { Metadata } from "next";
import { Cpu } from "lucide-react";
import { skillCategories } from "@/data/skills";
import { Container, SectionWrapper } from "@/components/layout/Container";
import { Badge } from "@/components/ui/Primitives";
import { SkillCard } from "@/components/cards/SkillCard";
import {
  StaggerContainer,
  StaggerItem,
} from "@/components/animations/MotionPrimitives";

export const metadata: Metadata = {
  title: "Skills",
  description:
    "Technical and professional skills of Sanatan Rana across Java, Python, C, JavaScript, React, Spring Boot, MySQL, and Computer Science.",
  alternates: { canonical: "/skills" },
};

export default function SkillsPage() {
  return (
    <SectionWrapper surface="primary">
      <Container>
        <div className="max-w-3xl">
          <Badge variant="accent">
            <Cpu className="h-3.5 w-3.5" />
            <span>Technical &amp; Professional Toolkit</span>
          </Badge>
          <h1 className="mt-4 text-4xl font-bold tracking-tight text-white sm:text-5xl">
            Skills &amp; Capabilities
          </h1>
          <p className="mt-4 text-base leading-relaxed text-[#A1A1AA] sm:text-lg">
            Organized by domain across backend engineering, frontend
            development, computer science fundamentals, and collaboration—with
            zero artificial percentage bars.
          </p>
        </div>

        <StaggerContainer className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {skillCategories.map((category) => (
            <StaggerItem key={category.id}>
              <SkillCard category={category} />
            </StaggerItem>
          ))}
        </StaggerContainer>
      </Container>
    </SectionWrapper>
  );
}
