"use client";

import React, { useMemo, useState } from "react";
import Image from "next/image";
import { Maximize2 } from "lucide-react";
import { GalleryCategory, GalleryItem } from "@/types";
import { galleryCategories } from "@/data/gallery";
import { Badge } from "@/components/ui/Primitives";
import { Lightbox } from "@/components/media/Lightbox";
import { cn } from "@/lib/utils";

export function GalleryGrid({
  items,
  showFilters = true,
}: {
  items: GalleryItem[];
  showFilters?: boolean;
}) {
  const [selectedCategory, setSelectedCategory] = useState<
    "All" | GalleryCategory
  >("All");
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);

  const filteredItems = useMemo(() => {
    if (selectedCategory === "All") return items;
    return items.filter((item) => item.category === selectedCategory);
  }, [items, selectedCategory]);

  function handlePrev() {
    setLightboxIdx((prev) =>
      prev === null ? null : (prev - 1 + filteredItems.length) % filteredItems.length
    );
  }

  function handleNext() {
    setLightboxIdx((prev) =>
      prev === null ? null : (prev + 1) % filteredItems.length
    );
  }

  return (
    <div>
      {showFilters ? (
        <div
          className="mb-8 flex flex-wrap gap-2"
          role="tablist"
          aria-label="Gallery Categories"
        >
          {galleryCategories.map((cat) => {
            const active = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => {
                  setSelectedCategory(cat);
                  setLightboxIdx(null);
                }}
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
      ) : null}

      <div className="columns-1 gap-6 space-y-6 sm:columns-2 lg:columns-3">
        {filteredItems.map((item, idx) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setLightboxIdx(idx)}
            className="glass-surface glass-surface-hover group relative block w-full break-inside-avoid overflow-hidden rounded-2xl text-left"
          >
            <div
              className={cn(
                "relative w-full overflow-hidden bg-[#0B0B19]",
                item.isPlaceholder || item.orientation === "landscape"
                  ? "aspect-[16/10]"
                  : "aspect-[4/5]"
              )}
            >
              <Image
                src={item.src}
                alt={item.title}
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                style={{
                  objectPosition: item.objectPosition ?? "50% 50%",
                }}
                className="object-cover transition-transform duration-500 group-hover:scale-[1.04]"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#070711]/85 via-transparent to-transparent" />
              <div className="absolute left-3.5 top-3.5 flex items-center gap-2">
                <Badge variant="accent">{item.category}</Badge>
              </div>
              <div className="absolute right-3.5 top-3.5 rounded-full border border-white/15 bg-[#070711]/70 p-2 text-white opacity-0 transition group-hover:opacity-100">
                <Maximize2 className="h-3.5 w-3.5" />
              </div>
            </div>

            <div className="p-4">
              <h3 className="text-base font-semibold text-white">
                {item.title}
              </h3>
              <p className="mt-1 text-xs leading-relaxed text-[#A1A1AA]">
                {item.caption}
              </p>
            </div>
          </button>
        ))}
      </div>

      <Lightbox
        items={filteredItems}
        activeIndex={lightboxIdx}
        onClose={() => setLightboxIdx(null)}
        onPrev={handlePrev}
        onNext={handleNext}
      />
    </div>
  );
}
