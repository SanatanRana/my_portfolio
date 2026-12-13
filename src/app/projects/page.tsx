import type { Metadata } from "next";
import { Layers } from "lucide-react";
import { projectsData } from "@/data/projects";
import { Container, SectionWrapper } from "@/components/layout/Container";
import { Badge } from "@/components/ui/Primitives";
import { ProjectsClient } from "@/components/sections/ProjectsClient";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Software projects built by Sanatan Rana including LearnGen, Votezy, BlogHub, School Fee Management System, and live web apps.",
  alternates: { canonical: "/projects" },
};

export default function ProjectsPage() {
  return (
    <SectionWrapper surface="primary">
      <Container>
        <div className="max-w-3xl">
          <Badge variant="accent">
            <Layers className="h-3.5 w-3.5" />
            <span>Engineering Portfolio</span>
          </Badge>
          <h1 className="mt-4 text-4xl font-bold tracking-tight text-white sm:text-5xl">
            Things I&apos;ve Built.
          </h1>
          <p className="mt-4 text-base leading-relaxed text-[#A1A1AA] sm:text-lg">
            A curated collection of full-stack platforms, Java &amp; Spring Boot
            backends, JWT-secured systems, and live frontend applications.
          </p>
        </div>

        <div className="mt-10">
          <ProjectsClient projects={projectsData} />
        </div>
      </Container>
    </SectionWrapper>
  );
}
