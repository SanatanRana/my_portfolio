"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Calendar, Clock, Search } from "lucide-react";
import { BlogCategory, BlogPostMeta } from "@/types";
import { Badge } from "@/components/ui/Primitives";
import { BlogCard } from "@/components/cards/BlogCard";
import { cn, formatDate } from "@/lib/utils";

const categories: ("All" | BlogCategory)[] = [
  "All",
  "Technology",
  "Programming",
  "Business",
  "Entrepreneurship",
  "Career",
  "Personal Experiences",
];

export function BlogClient({ posts }: { posts: BlogPostMeta[] }) {
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState<"All" | BlogCategory>("All");

  const featured = useMemo(
    () => posts.find((p) => p.featured) ?? posts[0],
    [posts]
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return posts.filter((post) => {
      const catMatch = selected === "All" || post.category === selected;
      const qMatch =
        !q ||
        post.title.toLowerCase().includes(q) ||
        post.subtitle.toLowerCase().includes(q) ||
        post.description.toLowerCase().includes(q) ||
        post.tags.some((t) => t.toLowerCase().includes(q));
      return catMatch && qMatch;
    });
  }, [posts, query, selected]);

  return (
    <div>
      {featured && !query && selected === "All" ? (
        <article className="glass-surface glass-surface-hover group mb-12 grid overflow-hidden rounded-3xl lg:grid-cols-12">
          <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-white/[0.08] bg-[#0B0B19] lg:col-span-6 lg:aspect-auto lg:min-h-[300px] lg:border-b-0 lg:border-r">
            <Image
              src={featured.coverImage}
              alt={featured.title}
              fill
              sizes="(max-width: 1024px) 100vw, 600px"
              className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
            />
            <div className="absolute left-4 top-4 flex gap-2">
              <Badge variant="accent">Featured Article</Badge>
              <Badge variant="blue">{featured.category}</Badge>
            </div>
          </div>
          <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-6">
            <div>
              <div className="flex flex-wrap gap-4 text-xs text-[#A1A1AA]">
                <span className="inline-flex items-center gap-1.5">
                  <Calendar className="h-3.5 w-3.5 text-[#C4B5FD]" />
                  {formatDate(featured.publishedAt)}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Clock className="h-3.5 w-3.5 text-[#C4B5FD]" />
                  {featured.readingTime}
                </span>
              </div>
              <h2 className="mt-3 text-2xl font-bold leading-snug text-white sm:text-3xl">
                <Link
                  href={`/blog/${featured.slug}`}
                  className="transition hover:text-[#C4B5FD]"
                >
                  {featured.title}
                </Link>
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#A1A1AA] sm:text-base">
                {featured.subtitle || featured.description}
              </p>
            </div>

            <div className="mt-6 border-t border-white/[0.06] pt-4">
              <Link
                href={`/blog/${featured.slug}`}
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-white transition hover:text-[#C4B5FD]"
              >
                <span>Read Featured Article</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </article>
      ) : null}

      <div className="mb-10 flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
        <div
          className="flex flex-wrap gap-2"
          role="tablist"
          aria-label="Blog Categories"
        >
          {categories.map((cat) => {
            const active = selected === cat;
            return (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelected(cat)}
                className={cn(
                  "rounded-full border px-3.5 py-2 text-xs font-medium transition sm:text-sm",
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

        <div className="relative w-full lg:w-72">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#A1A1AA]" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search articles..."
            aria-label="Search blog articles"
            className="w-full rounded-full border border-white/10 bg-[#151529]/80 py-2.5 pl-10 pr-4 text-sm text-white placeholder-[#A1A1AA] focus:border-[#8B5CF6] focus:outline-none"
          />
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="glass-surface rounded-2xl p-12 text-center">
          <p className="text-base font-semibold text-white">
            No matching articles found
          </p>
          <p className="mt-1.5 text-sm text-[#A1A1AA]">
            Try another keyword or reset to All categories.
          </p>
        </div>
      ) : (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((post) => (
            <BlogCard key={post.slug} post={post} />
          ))}
        </div>
      )}
    </div>
  );
}
