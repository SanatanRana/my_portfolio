import React from "react";
import { ExternalLink, Award } from "lucide-react";
import { JourneyMilestone } from "@/types";
import { Badge } from "@/components/ui/Primitives";
import { isSafeExternalUrl } from "@/lib/utils";

export function TimelineItem({ milestone }: { milestone: JourneyMilestone }) {
  const hasExternal = isSafeExternalUrl(milestone.externalUrl);

  return (
    <div className="relative pl-8 sm:pl-12">
      {/* Vertical timeline spine */}
      <div
        aria-hidden="true"
        className="absolute bottom-0 left-[11px] top-2 w-px bg-gradient-to-b from-[#8B5CF6] via-[#3B82F6]/60 to-white/10 sm:left-[15px]"
      />
      {/* Node marker */}
      <div
        aria-hidden="true"
        className="absolute left-0 top-1.5 flex h-6 w-6 items-center justify-center rounded-full border border-[#8B5CF6] bg-[#070711] shadow-[0_0_16px_rgba(139,92,246,0.55)] sm:h-8 sm:w-8"
      >
        <span className="h-2.5 w-2.5 rounded-full bg-gradient-to-r from-[#8B5CF6] to-[#3B82F6]" />
      </div>

      <article className="glass-surface glass-surface-hover rounded-2xl p-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <Badge variant={milestone.highlight ? "accent" : "blue"}>
            {milestone.year}
          </Badge>
          {milestone.achievement ? (
            <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#C4B5FD]">
              <Award className="h-3.5 w-3.5" />
              <span>{milestone.achievement}</span>
            </span>
          ) : null}
        </div>

        <h3 className="mt-3 text-xl font-bold text-white">
          {milestone.title}
        </h3>
        <p className="mt-1 text-sm font-medium text-zinc-300">
          {milestone.subtitle}
        </p>
        <p className="mt-3 text-sm leading-relaxed text-[#A1A1AA]">
          {milestone.description}
        </p>

        {hasExternal ? (
          <div className="mt-4">
            <a
              href={milestone.externalUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#C4B5FD] hover:text-white"
            >
              <span>View Live Milestone</span>
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </div>
        ) : null}
      </article>
    </div>
  );
}
