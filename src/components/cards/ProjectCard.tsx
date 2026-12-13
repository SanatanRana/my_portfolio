import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, ExternalLink, Github } from "lucide-react";
import { ProjectItem } from "@/types";
import { Badge } from "@/components/ui/Primitives";
import { isSafeExternalUrl, cn } from "@/lib/utils";

export function ProjectCard({
  project,
  featuredLayout = false,
}: {
  project: ProjectItem;
  featuredLayout?: boolean;
}) {
  const hasLive = isSafeExternalUrl(project.liveUrl);
  const hasGithub = isSafeExternalUrl(project.githubUrl);

  return (
    <article
      className={cn(
        "glass-surface glass-surface-hover group flex flex-col overflow-hidden rounded-2xl",
        featuredLayout && "lg:grid lg:grid-cols-12"
      )}
    >
      <div
        className={cn(
          "relative aspect-[16/10] w-full overflow-hidden border-b border-white/[0.08] bg-[#0B0B19]",
          featuredLayout && "lg:col-span-6 lg:aspect-auto lg:min-h-[280px] lg:border-b-0 lg:border-r"
        )}
      >
        <Image
          src={project.thumbnail}
          alt={`${project.name} preview screenshot`}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 600px"
          className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#070711]/70 via-transparent to-transparent" />
        <div className="absolute left-4 top-4 flex flex-wrap gap-2">
          <Badge variant="accent">{project.category}</Badge>
          {project.status === "Live" ? (
            <Badge variant="blue">Live</Badge>
          ) : null}
        </div>
      </div>

      <div
        className={cn(
          "flex flex-1 flex-col justify-between p-6",
          featuredLayout && "lg:col-span-6 lg:p-8"
        )}
      >
        <div>
          <div className="flex items-start justify-between gap-3">
            <div>
              <h3 className="text-xl font-bold tracking-tight text-white">
                {project.name}
              </h3>
              <p className="mt-1 text-xs font-medium uppercase tracking-wider text-[#C4B5FD]">
                {project.shortTagline}
              </p>
            </div>
          </div>

          <p className="mt-3 text-sm leading-relaxed text-[#A1A1AA]">
            {project.description}
          </p>

          <div className="mt-4 flex flex-wrap gap-1.5">
            {project.technologies.map((tech) => (
              <span
                key={tech}
                className="rounded-lg border border-white/10 bg-white/[0.03] px-2.5 py-1 text-xs text-zinc-200"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-white/[0.06] pt-4">
          <Link
            href={`/projects/${project.slug}`}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-white transition hover:text-[#C4B5FD]"
          >
            <span>View Details</span>
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
          </Link>

          <div className="flex items-center gap-2">
            {hasGithub ? (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${project.name} GitHub repository`}
                className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.04] px-3 py-1.5 text-xs text-zinc-200 transition hover:border-[#8B5CF6]/50 hover:text-white"
              >
                <Github className="h-3.5 w-3.5" />
                <span>Code</span>
              </a>
            ) : (
              <span className="rounded-full border border-white/[0.07] px-2.5 py-1 text-[11px] text-[#A1A1AA]">
                Repo pending
              </span>
            )}

            {hasLive ? (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${project.name} live demo`}
                className="inline-flex items-center gap-1.5 rounded-full border border-[#3B82F6]/40 bg-[#3B82F6]/15 px-3 py-1.5 text-xs font-medium text-blue-200 transition hover:bg-[#3B82F6]/25 hover:text-white"
              >
                <span>Live Demo</span>
                <ExternalLink className="h-3 w-3" />
              </a>
            ) : null}
          </div>
        </div>
      </div>
    </article>
  );
}
