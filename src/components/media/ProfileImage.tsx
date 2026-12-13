"use client";

import React from "react";
import Image from "next/image";
import { Sparkles } from "lucide-react";
import { FloatingElements } from "@/components/animations/MotionPrimitives";
import { profileData } from "@/data/profile";

export function ProfileImage({
  src = profileData.portrait.src,
  alt = profileData.portrait.alt,
  badge = profileData.heroBadge,
  isPlaceholder = profileData.portrait.isPlaceholder,
  priority = true,
}: {
  src?: string;
  alt?: string;
  badge?: string;
  isPlaceholder?: boolean;
  priority?: boolean;
}) {
  return (
    <div className="relative mx-auto w-full max-w-[420px]">
      {/* Animated ambient purple-blue glow */}
      <div
        aria-hidden="true"
        className="absolute -inset-6 rounded-[2.5rem] bg-gradient-to-tr from-[#8B5CF6]/30 via-[#3B82F6]/20 to-[#C4B5FD]/15 blur-3xl"
      />

      <FloatingElements range={6} duration={6}>
        <div className="glass-surface relative overflow-hidden rounded-[2rem] border border-[#8B5CF6]/40 p-2.5 shadow-2xl shadow-[#8B5CF6]/15">
          <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[1.5rem] bg-[#0B0B19]">
            <Image
              src={src}
              alt={alt}
              fill
              priority={priority}
              sizes="(max-width: 768px) 90vw, 420px"
              className="object-cover object-[50%_25%]"
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#070711]/70 via-transparent to-transparent" />

            {isPlaceholder ? (
              <div className="absolute right-3 top-3 rounded-full border border-white/15 bg-[#070711]/75 px-3 py-1 text-[11px] font-medium text-[#A1A1AA] backdrop-blur-md">
                Portrait Asset Slot
              </div>
            ) : null}
          </div>

          <div className="mt-3 flex items-center justify-between px-2 pb-1">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#8B5CF6]/40 bg-[#8B5CF6]/15 px-3 py-1 text-xs font-medium text-[#C4B5FD]">
              <Sparkles className="h-3.5 w-3.5" />
              <span>{badge}</span>
            </span>
            <span className="font-mono text-[11px] text-[#A1A1AA]">
              2022–2026
            </span>
          </div>
        </div>
      </FloatingElements>
    </div>
  );
}
