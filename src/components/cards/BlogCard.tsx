import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Calendar, Clock } from "lucide-react";
import { BlogPostMeta } from "@/types";
import { Badge } from "@/components/ui/Primitives";
import { formatDate } from "@/lib/utils";

export function BlogCard({ post }: { post: BlogPostMeta }) {
  return (
    <article className="glass-surface glass-surface-hover group flex h-full flex-col overflow-hidden rounded-2xl">
      <div className="relative aspect-[16/9] w-full overflow-hidden border-b border-white/[0.08] bg-[#0B0B19]">
        <Image
          src={post.coverImage}
          alt={post.title}
          fill
          sizes="(max-width: 768px) 100vw, 33vw"
          className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
        />
        <div className="absolute left-4 top-4">
          <Badge variant="accent">{post.category}</Badge>
        </div>
      </div>

      <div className="flex flex-1 flex-col justify-between p-6">
        <div>
          <div className="flex flex-wrap items-center gap-4 text-xs text-[#A1A1AA]">
            <span className="inline-flex items-center gap-1.5">
              <Calendar className="h-3.5 w-3.5 text-[#C4B5FD]" />
              {formatDate(post.publishedAt)}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Clock className="h-3.5 w-3.5 text-[#C4B5FD]" />
              {post.readingTime}
            </span>
          </div>

          <h3 className="mt-3 text-lg font-bold leading-snug text-white transition group-hover:text-[#C4B5FD]">
            <Link href={`/blog/${post.slug}`}>{post.title}</Link>
          </h3>

          <p className="mt-2.5 line-clamp-3 text-sm leading-relaxed text-[#A1A1AA]">
            {post.subtitle || post.description}
          </p>
        </div>

        <div className="mt-5 border-t border-white/[0.06] pt-4">
          <Link
            href={`/blog/${post.slug}`}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-white transition hover:text-[#C4B5FD]"
          >
            <span>Read Article</span>
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
          </Link>
        </div>
      </div>
    </article>
  );
}
