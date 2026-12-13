import React from "react";
import { GraduationCap, MapPin, Award } from "lucide-react";
import { EducationItem } from "@/types";
import { Badge } from "@/components/ui/Primitives";

export function EducationCard({ item }: { item: EducationItem }) {
  return (
    <article className="glass-surface glass-surface-hover rounded-2xl p-6 sm:p-8">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div className="flex items-start gap-3.5">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#8B5CF6]/40 bg-[#8B5CF6]/15 text-[#C4B5FD]">
            <GraduationCap className="h-5 w-5" />
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-[#C4B5FD]">
              {item.period}
            </p>
            <h3 className="mt-1 text-xl font-bold text-white">{item.degree}</h3>
            <p className="mt-1 text-sm font-medium text-zinc-200">
              {item.institution}
            </p>
            <p className="mt-1 inline-flex items-center gap-1 text-xs text-[#A1A1AA]">
              <MapPin className="h-3.5 w-3.5 text-[#8B5CF6]" />
              <span>{item.location}</span>
            </p>
          </div>
        </div>

        <Badge variant="blue" className="px-3.5 py-1.5 text-xs font-semibold">
          <Award className="h-3.5 w-3.5" />
          <span>
            {item.scoreLabel}: {item.scoreValue}
          </span>
        </Badge>
      </div>

      <ul className="mt-5 space-y-2 border-t border-white/[0.06] pt-4 text-sm leading-relaxed text-[#A1A1AA]">
        {item.highlights.map((point) => (
          <li key={point} className="flex items-start gap-2.5">
            <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#8B5CF6]" />
            <span>{point}</span>
          </li>
        ))}
      </ul>
    </article>
  );
}
