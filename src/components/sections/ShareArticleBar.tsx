"use client";

import React, { useState } from "react";
import { Check, Copy, Share2 } from "lucide-react";

export function ShareArticleBar({
  title,
  url,
}: {
  title: string;
  url: string;
}) {
  const [copied, setCopied] = useState(false);

  async function copyUrl() {
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard blocked
    }
  }

  const encodedUrl = encodeURIComponent(url);
  const encodedTitle = encodeURIComponent(title);

  return (
    <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-white/10 bg-[#101020]/80 p-5">
      <div className="flex items-center gap-2 text-sm font-medium text-white">
        <Share2 className="h-4 w-4 text-[#C4B5FD]" />
        <span>Share this article</span>
      </div>

      <div className="flex flex-wrap items-center gap-2.5">
        <button
          type="button"
          onClick={copyUrl}
          className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-[#151529] px-3.5 py-1.5 text-xs font-medium text-zinc-200 transition hover:border-[#8B5CF6] hover:text-white"
        >
          {copied ? (
            <>
              <Check className="h-3.5 w-3.5 text-emerald-400" />
              <span>Copied Link</span>
            </>
          ) : (
            <>
              <Copy className="h-3.5 w-3.5" />
              <span>Copy Link</span>
            </>
          )}
        </button>

        <a
          href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodedUrl}`}
          target="_blank"
          rel="noopener noreferrer"
          className="rounded-full border border-white/15 bg-[#151529] px-3.5 py-1.5 text-xs font-medium text-zinc-200 transition hover:border-[#3B82F6] hover:text-white"
        >
          LinkedIn
        </a>

        <a
          href={`https://twitter.com/intent/tweet?text=${encodedTitle}&url=${encodedUrl}`}
          target="_blank"
          rel="noopener noreferrer"
          className="rounded-full border border-white/15 bg-[#151529] px-3.5 py-1.5 text-xs font-medium text-zinc-200 transition hover:border-[#8B5CF6] hover:text-white"
        >
          X / Share
        </a>
      </div>
    </div>
  );
}
