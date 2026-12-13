import React from "react";
import { ArrowUpRight, Clock } from "lucide-react";
import { SocialLinkItem } from "@/types";
import { SocialIcon } from "@/components/ui/SocialIcon";
import { isSafeExternalUrl } from "@/lib/utils";

export function SocialCard({ item }: { item: SocialLinkItem }) {
  const isActive = item.configured && isSafeExternalUrl(item.url);

  const cardInner = (
    <div className="flex h-full flex-col justify-between">
      <div>
        <div className="flex items-center justify-between gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-[#101020] text-[#C4B5FD] transition group-hover:border-[#8B5CF6]/50 group-hover:text-white">
            <SocialIcon platform={item.platform} className="h-5 w-5" />
          </div>

          {isActive ? (
            <span className="inline-flex items-center gap-1 rounded-full border border-[#8B5CF6]/40 bg-[#8B5CF6]/15 px-2.5 py-1 text-[11px] font-medium text-[#C4B5FD]">
              <span>Visit</span>
              <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </span>
          ) : (
            <span className="inline-flex items-center gap-1 rounded-full border border-white/10 bg-white/[0.03] px-2.5 py-1 text-[11px] text-[#A1A1AA]">
              <Clock className="h-3 w-3" />
              <span>Unconfigured</span>
            </span>
          )}
        </div>

        <h3 className="mt-4 text-lg font-semibold text-white">
          {item.platform}
        </h3>
        <p className="mt-0.5 text-xs font-medium text-[#C4B5FD]">
          {item.handle}
        </p>
        <p className="mt-2.5 text-sm leading-relaxed text-[#A1A1AA]">
          {item.description}
        </p>
      </div>
    </div>
  );

  if (isActive) {
    return (
      <a
        href={item.url}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Visit Sanatan Rana on ${item.platform} (${item.handle})`}
        className="glass-surface glass-surface-hover group block h-full rounded-2xl p-6"
      >
        {cardInner}
      </a>
    );
  }

  return (
    <div
      aria-label={`${item.platform} profile link pending configuration`}
      className="glass-surface h-full rounded-2xl p-6 opacity-80"
    >
      {cardInner}
    </div>
  );
}
