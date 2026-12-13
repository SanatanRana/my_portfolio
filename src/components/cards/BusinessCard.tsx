import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, ExternalLink } from "lucide-react";
import { BusinessVenture } from "@/types";
import { Badge } from "@/components/ui/Primitives";
import { isSafeExternalUrl } from "@/lib/utils";

export function BusinessCard({ venture }: { venture: BusinessVenture }) {
  const hasWeb = isSafeExternalUrl(venture.websiteUrl);
  const hasSocial = isSafeExternalUrl(venture.socialUrl);

  return (
    <article className="glass-surface glass-surface-hover group flex flex-col overflow-hidden rounded-2xl">
      {venture.coverImage ? (
        <div className="relative aspect-[16/9] w-full overflow-hidden border-b border-white/[0.08] bg-[#0B0B19]">
          <Image
            src={venture.coverImage}
            alt={venture.name}
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
          />
          <div className="absolute left-4 top-4 flex flex-wrap gap-2">
            <Badge variant="accent">{venture.category}</Badge>
            <Badge variant="blue">{venture.status}</Badge>
            {venture.isSampleTemplate ? (
              <Badge variant="warning">Sample Template</Badge>
            ) : null}
          </div>
        </div>
      ) : null}

      <div className="flex flex-1 flex-col justify-between p-6">
        <div>
          <h3 className="text-xl font-bold text-white">{venture.name}</h3>
          <p className="mt-2.5 text-sm leading-relaxed text-[#A1A1AA]">
            {venture.description}
          </p>
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-white/[0.06] pt-4">
          <Link
            href={`/business/${venture.slug}`}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-white transition hover:text-[#C4B5FD]"
          >
            <span>Explore Venture</span>
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
          </Link>

          <div className="flex items-center gap-2">
            {hasWeb ? (
              <a
                href={venture.websiteUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 rounded-full border border-white/10 px-3 py-1 text-xs text-zinc-200 hover:border-[#8B5CF6]/50 hover:text-white"
              >
                <span>Website</span>
                <ExternalLink className="h-3 w-3" />
              </a>
            ) : null}
            {hasSocial ? (
              <a
                href={venture.socialUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 rounded-full border border-white/10 px-3 py-1 text-xs text-zinc-200 hover:border-[#8B5CF6]/50 hover:text-white"
              >
                <span>Channel</span>
                <ExternalLink className="h-3 w-3" />
              </a>
            ) : null}
          </div>
        </div>
      </div>
    </article>
  );
}
