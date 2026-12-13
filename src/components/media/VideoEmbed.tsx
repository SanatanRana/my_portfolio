import React from "react";
import { isSafeExternalUrl } from "@/lib/utils";

/**
 * Optional Video Embed component.
 * Renders only when a valid YouTube embed URL is configured.
 */
export function VideoEmbed({
  embedUrl,
  title,
}: {
  embedUrl?: string;
  title: string;
}) {
  if (!isSafeExternalUrl(embedUrl)) return null;

  return (
    <div className="glass-surface overflow-hidden rounded-2xl p-2">
      <div className="relative aspect-video w-full overflow-hidden rounded-xl bg-[#070711]">
        <iframe
          src={embedUrl}
          title={title}
          loading="lazy"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
          className="h-full w-full border-0"
        />
      </div>
    </div>
  );
}
