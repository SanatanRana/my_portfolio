import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowLeft,
  CheckCircle2,
  ExternalLink,
  Github,
  Layers,
  AlertTriangle,
  Wrench,
} from "lucide-react";
import { projectsData } from "@/data/projects";
import { Container, SectionWrapper } from "@/components/layout/Container";
import { Badge } from "@/components/ui/Primitives";
import { Button } from "@/components/ui/Button";
import { ProjectCard } from "@/components/cards/ProjectCard";
import { isSafeExternalUrl } from "@/lib/utils";

export function generateStaticParams() {
  return projectsData.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = projectsData.find((p) => p.slug === slug);
  if (!project) return { title: "Project Not Found" };

  return {
    title: project.name,
    description: project.description,
    alternates: { canonical: `/projects/${project.slug}` },
  };
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = projectsData.find((p) => p.slug === slug);
  if (!project) notFound();

  const related = projectsData
    .filter((p) => p.slug !== project.slug)
    .slice(0, 2);

  const hasLive = isSafeExternalUrl(project.liveUrl);
  const hasGithub = isSafeExternalUrl(project.githubUrl);

  return (
    <SectionWrapper surface="primary">
      <Container>
        <Link
          href="/projects"
          className="inline-flex items-center gap-2 text-xs font-medium text-[#C4B5FD] transition hover:text-white sm:text-sm"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Back to All Projects</span>
        </Link>

        <div className="mt-6 grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <div className="flex flex-wrap gap-2">
              <Badge variant="accent">{project.category}</Badge>
              <Badge variant="blue">{project.status}</Badge>
            </div>
            <h1 className="mt-4 text-3xl font-bold tracking-tight text-white sm:text-5xl">
              {project.name}
            </h1>
            <p className="mt-2 text-lg font-medium text-[#C4B5FD]">
              {project.shortTagline}
            </p>
            <p className="mt-4 text-base leading-relaxed text-[#A1A1AA]">
              {project.overview}
            </p>
          </div>

          <div className="flex flex-wrap gap-3 lg:col-span-4 lg:justify-end">
            {hasLive ? (
              <Button href={project.liveUrl} external variant="primary">
                <span>Live Demo</span>
                <ExternalLink className="h-4 w-4" />
              </Button>
            ) : null}
            {hasGithub ? (
              <Button href={project.githubUrl} external variant="secondary">
                <Github className="h-4 w-4" />
                <span>GitHub Repo</span>
              </Button>
            ) : (
              <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-[#151529] px-4 py-2.5 text-xs text-[#A1A1AA]">
                <Github className="h-4 w-4" />
                <span>GitHub URL pending configuration</span>
              </span>
            )}
          </div>
        </div>

        {/* Screenshots */}
        <div className="mt-10 grid gap-6">
          {project.screenshots.map((shot) => (
            <figure
              key={shot.caption}
              className="glass-surface overflow-hidden rounded-3xl p-2.5"
            >
              <div className="relative aspect-[16/9] w-full overflow-hidden rounded-2xl bg-[#0B0B19]">
                <Image
                  src={shot.src}
                  alt={shot.caption}
                  fill
                  priority
                  sizes="(max-width: 1200px) 100vw, 1100px"
                  className="object-cover"
                />
              </div>
              <figcaption className="px-3 pb-1 pt-3 text-xs text-[#A1A1AA]">
                {shot.caption}
              </figcaption>
            </figure>
          ))}
        </div>

        {/* Problem & Solution */}
        <div className="mt-10 grid gap-6 md:grid-cols-2">
          <div className="glass-surface rounded-2xl p-6 sm:p-8">
            <h2 className="text-lg font-bold text-white">
              Problem Being Solved
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#A1A1AA] sm:text-base">
              {project.problem}
            </p>
          </div>
          <div className="glass-surface rounded-2xl p-6 sm:p-8">
            <h2 className="text-lg font-bold text-white">Solution</h2>
            <p className="mt-3 text-sm leading-relaxed text-[#A1A1AA] sm:text-base">
              {project.solution}
            </p>
          </div>
        </div>

        {/* Features, Tech, Challenges, Contribution */}
        <div className="mt-8 grid gap-6 lg:grid-cols-12">
          <div className="glass-surface rounded-2xl p-6 sm:p-8 lg:col-span-7">
            <h2 className="flex items-center gap-2 text-lg font-bold text-white">
              <Layers className="h-5 w-5 text-[#C4B5FD]" />
              <span>Key Features</span>
            </h2>
            <ul className="mt-4 space-y-3">
              {project.features.map((feat) => (
                <li
                  key={feat}
                  className="flex items-start gap-2.5 text-sm leading-relaxed text-[#A1A1AA]"
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#8B5CF6]" />
                  <span>{feat}</span>
                </li>
              ))}
            </ul>

            <h2 className="mt-8 flex items-center gap-2 text-lg font-bold text-white">
              <AlertTriangle className="h-5 w-5 text-[#C4B5FD]" />
              <span>Development Challenges</span>
            </h2>
            <ul className="mt-4 space-y-3">
              {project.challenges.map((ch) => (
                <li
                  key={ch}
                  className="flex items-start gap-2.5 text-sm leading-relaxed text-[#A1A1AA]"
                >
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#3B82F6]" />
                  <span>{ch}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-6 lg:col-span-5">
            <div className="glass-surface rounded-2xl p-6">
              <h2 className="flex items-center gap-2 text-lg font-bold text-white">
                <Wrench className="h-5 w-5 text-[#C4B5FD]" />
                <span>Technologies</span>
              </h2>
              <div className="mt-4 flex flex-wrap gap-2">
                {project.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-xl border border-[#8B5CF6]/30 bg-[#8B5CF6]/10 px-3 py-1.5 text-xs font-medium text-[#C4B5FD]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            <div className="glass-surface rounded-2xl p-6">
              <h2 className="text-lg font-bold text-white">My Contribution</h2>
              <p className="mt-3 text-sm leading-relaxed text-[#A1A1AA]">
                {project.contribution}
              </p>
              {project.architectureNotes && project.architectureNotes.length > 0 ? (
                <div className="mt-5 border-t border-white/[0.06] pt-4">
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#C4B5FD]">
                    Architecture Notes
                  </p>
                  <ul className="mt-2 space-y-1.5 text-xs text-zinc-300">
                    {project.architectureNotes.map((note) => (
                      <li key={note}>{note}</li>
                    ))}
                  </ul>
                </div>
              ) : null}
            </div>
          </div>
        </div>

        {/* Related Projects */}
        <div className="mt-16 border-t border-white/[0.08] pt-12">
          <h2 className="text-2xl font-bold text-white">Related Projects</h2>
          <div className="mt-6 grid gap-6 md:grid-cols-2">
            {related.map((p) => (
              <ProjectCard key={p.slug} project={p} />
            ))}
          </div>
        </div>
      </Container>
    </SectionWrapper>
  );
}
