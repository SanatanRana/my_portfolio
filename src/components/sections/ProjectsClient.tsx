"use client";

import React, { useMemo, useState } from "react";
import { Search } from "lucide-react";
import { ProjectCategory, ProjectItem } from "@/types";
import { projectCategories } from "@/data/projects";
import { ProjectCard } from "@/components/cards/ProjectCard";
import { cn } from "@/lib/utils";

export function ProjectsClient({ projects }: { projects: ProjectItem[] }) {
  const [query, setQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<
    "All" | ProjectCategory
  >("All");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return projects.filter((p) => {
      const matchesCat =
        selectedCategory === "All" || p.category === selectedCategory;
      const matchesQuery =
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.shortTagline.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q) ||
        p.technologies.some((t) => t.toLowerCase().includes(q));
      return matchesCat && matchesQuery;
    });
  }, [projects, query, selectedCategory]);

  return (
    <div>
      <div className="mb-10 flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
        <div
          className="flex flex-wrap gap-2"
          role="tablist"
          aria-label="Project Categories"
        >
          {projectCategories.map((cat) => {
            const active = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedCategory(cat)}
                className={cn(
                  "rounded-full border px-4 py-2 text-xs font-medium transition sm:text-sm",
                  active
                    ? "border-[#8B5CF6] bg-[#8B5CF6]/20 text-white shadow-sm shadow-[#8B5CF6]/20"
                    : "border-white/10 bg-[#151529]/60 text-[#A1A1AA] hover:border-white/25 hover:text-white"
                )}
              >
                {cat}
              </button>
            );
          })}
        </div>

        <div className="relative w-full lg:w-72">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#A1A1AA]" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search projects or tech..."
            aria-label="Search projects"
            className="w-full rounded-full border border-white/10 bg-[#151529]/80 py-2.5 pl-10 pr-4 text-sm text-white placeholder-[#A1A1AA] transition focus:border-[#8B5CF6] focus:outline-none"
          />
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="glass-surface rounded-2xl p-12 text-center">
          <p className="text-base font-semibold text-white">
            No matching projects found
          </p>
          <p className="mt-1.5 text-sm text-[#A1A1AA]">
            Try clearing the search query or selecting &ldquo;All&rdquo;.
          </p>
          <button
            type="button"
            onClick={() => {
              setQuery("");
              setSelectedCategory("All");
            }}
            className="mt-4 rounded-full border border-[#8B5CF6]/40 bg-[#8B5CF6]/15 px-4 py-2 text-xs font-semibold text-[#C4B5FD] hover:bg-[#8B5CF6]/25"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="grid gap-6 md:grid-cols-2">
          {filtered.map((project) => (
            <ProjectCard key={project.slug} project={project} />
          ))}
        </div>
      )}
    </div>
  );
}
