"use client";

import React, { useEffect, useRef } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ChevronLeft, ChevronRight, X, MapPin, Calendar } from "lucide-react";
import { GalleryItem } from "@/types";
import { Badge } from "@/components/ui/Primitives";

export function Lightbox({
  items,
  activeIndex,
  onClose,
  onPrev,
  onNext,
}: {
  items: GalleryItem[];
  activeIndex: number | null;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
}) {
  const prefersReducedMotion = useReducedMotion();
  const touchStartX = useRef<number | null>(null);
  const activeItem = activeIndex !== null ? items[activeIndex] : null;

  useEffect(() => {
    if (activeIndex === null) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft") onPrev();
      if (e.key === "ArrowRight") onNext();
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKey);
    };
  }, [activeIndex, onClose, onPrev, onNext]);

  return (
    <AnimatePresence>
      {activeItem && activeIndex !== null ? (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: prefersReducedMotion ? 0 : 0.2 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#070711]/90 p-4 backdrop-blur-lg sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-label={activeItem.title}
          onClick={onClose}
          onTouchStart={(e) => {
            touchStartX.current = e.touches[0]?.clientX ?? null;
          }}
          onTouchEnd={(e) => {
            if (touchStartX.current === null) return;
            const diff = (e.changedTouches[0]?.clientX ?? 0) - touchStartX.current;
            if (diff > 50) onPrev();
            if (diff < -50) onNext();
            touchStartX.current = null;
          }}
        >
          <motion.div
            initial={prefersReducedMotion ? false : { scale: 0.96, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={prefersReducedMotion ? undefined : { scale: 0.96, opacity: 0 }}
            transition={{ duration: 0.22 }}
            onClick={(e) => e.stopPropagation()}
            className="glass-surface relative flex w-full max-w-4xl flex-col overflow-hidden rounded-3xl border border-white/15 bg-[#0D0D1C]"
          >
            <div className="flex items-center justify-between border-b border-white/10 px-5 py-3.5">
              <div className="flex items-center gap-2.5">
                <Badge variant="accent">{activeItem.category}</Badge>
                <span className="text-xs text-[#A1A1AA]">
                  {activeIndex + 1} / {items.length}
                </span>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close lightbox"
                className="rounded-full border border-white/10 p-2 text-[#A1A1AA] transition hover:border-white/30 hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="relative aspect-[16/10] w-full bg-[#070711]">
              <Image
                src={activeItem.src}
                alt={activeItem.title}
                fill
                sizes="(max-width: 1024px) 100vw, 900px"
                className="object-contain"
              />

              {items.length > 1 ? (
                <>
                  <button
                    type="button"
                    onClick={onPrev}
                    aria-label="Previous photograph"
                    className="absolute left-3 top-1/2 -translate-y-1/2 rounded-full border border-white/15 bg-[#070711]/80 p-2.5 text-white backdrop-blur-md transition hover:border-[#8B5CF6]"
                  >
                    <ChevronLeft className="h-5 w-5" />
                  </button>
                  <button
                    type="button"
                    onClick={onNext}
                    aria-label="Next photograph"
                    className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full border border-white/15 bg-[#070711]/80 p-2.5 text-white backdrop-blur-md transition hover:border-[#8B5CF6]"
                  >
                    <ChevronRight className="h-5 w-5" />
                  </button>
                </>
              ) : null}
            </div>

            <div className="p-5 sm:p-6">
              <h3 className="text-lg font-bold text-white">
                {activeItem.title}
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-[#A1A1AA]">
                {activeItem.caption}
              </p>
              <div className="mt-3 flex flex-wrap gap-4 text-xs text-[#C4B5FD]">
                {activeItem.date ? (
                  <span className="inline-flex items-center gap-1.5">
                    <Calendar className="h-3.5 w-3.5" />
                    {activeItem.date}
                  </span>
                ) : null}
                {activeItem.location ? (
                  <span className="inline-flex items-center gap-1.5">
                    <MapPin className="h-3.5 w-3.5" />
                    {activeItem.location}
                  </span>
                ) : null}
              </div>
            </div>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
