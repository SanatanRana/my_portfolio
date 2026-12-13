"use client";

import React, { useMemo, useState } from "react";
import Image from "next/image";
import { Trophy, FileDown } from "lucide-react";
import { AchievementCategory, AchievementItem } from "@/types";
import { achievementCategories } from "@/data/achievements";
import { Badge } from "@/components/ui/Primitives";
import { cn, isSafeExternalUrl } from "@/lib/utils";

export function AchievementsClient({ items }: { items: AchievementItem[] }) {
  const [selected, setSelected] = useState<"All" | AchievementCategory>("All");

  const filtered = useMemo(() => {
    if (selected === "All") return items;
    return items.filter((item) => item.category === selected);
  }, [items, selected]);

  return (
    <div>
      <div
        className="mb-10 flex flex-wrap gap-2"
        role="tablist"
        aria-label="Achievement Categories"
      >
        {achievementCategories.map((cat) => {
          const active = selected === cat;
          return (
            <button
              key={cat}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setSelected(cat)}
              className={cn(
                "rounded-full border px-4 py-2 text-xs font-medium transition sm:text-sm",
                active
                  ? "border-[#8B5CF6] bg-[#8B5CF6]/20 text-white"
                  : "border-white/10 bg-[#151529]/60 text-[#A1A1AA] hover:border-white/25 hover:text-white"
              )}
            >
              {cat}
            </button>
          );
        })}
      </div>

      {filtered.length === 0 ? (
        <div className="glass-surface rounded-2xl p-10 text-center">
          <p className="text-base font-semibold text-white">
            No items in this category yet
          </p>
          <p className="mt-1.5 text-sm text-[#A1A1AA]">
            Add verified certificates or milestones in{" "}
            <code className="text-[#C4B5FD]">src/data/achievements.ts</code>.
          </p>
        </div>
      ) : (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((item) => (
            <article
              key={item.id}
              className="glass-surface glass-surface-hover flex flex-col justify-between overflow-hidden rounded-2xl"
            >
              <div>
                {item.certificateImage ? (
                  <div className="relative aspect-[16/10] w-full border-b border-white/[0.08] bg-[#0B0B19]">
                    <Image
                      src={item.certificateImage}
                      alt={item.title}
                      fill
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className="object-cover"
                    />
                    <div className="absolute left-3.5 top-3.5 flex flex-wrap gap-2">
                      <Badge variant="accent">{item.category}</Badge>
                      {item.isPlaceholder ? (
                        <Badge variant="warning">Upload Slot</Badge>
                      ) : null}
                    </div>
                  </div>
                ) : null}

                <div className="p-6">
                  <div className="flex items-center justify-between gap-2 text-xs text-[#C4B5FD]">
                    <span className="inline-flex items-center gap-1.5 font-medium">
                      <Trophy className="h-3.5 w-3.5" />
                      {item.organization}
                    </span>
                    <span className="font-mono text-[#A1A1AA]">{item.date}</span>
                  </div>

                  <h3 className="mt-3 text-lg font-bold text-white">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#A1A1AA]">
                    {item.description}
                  </p>
                </div>
              </div>

              {item.pdfUrl &&
              (item.pdfUrl.startsWith("/") || isSafeExternalUrl(item.pdfUrl)) ? (
                <div className="border-t border-white/[0.06] px-6 py-3.5">
                  <a
                    href={item.pdfUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#C4B5FD] hover:text-white"
                  >
                    <FileDown className="h-4 w-4" />
                    <span>View Certificate PDF</span>
                  </a>
                </div>
              ) : null}
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
