import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { ArrowLeft, Calendar, Clock, User } from "lucide-react";
import { getAllBlogPosts, getBlogPostBySlug } from "@/lib/blog";
import { profileData } from "@/data/profile";
import { Container, SectionWrapper } from "@/components/layout/Container";
import { Badge } from "@/components/ui/Primitives";
import { BlogCard } from "@/components/cards/BlogCard";
import { ShareArticleBar } from "@/components/sections/ShareArticleBar";
import { formatDate, slugifyHeading } from "@/lib/utils";

export function generateStaticParams() {
  return getAllBlogPosts().map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);
  if (!post) return { title: "Article Not Found" };

  return {
    title: post.title,
    description: post.description || post.subtitle,
    alternates: { canonical: `/blog/${post.slug}` },
    openGraph: {
      type: "article",
      title: post.title,
      description: post.description || post.subtitle,
      publishedTime: post.publishedAt,
      authors: [post.author],
    },
  };
}

export default async function BlogDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);
  if (!post) notFound();

  const related = getAllBlogPosts()
    .filter((p) => p.slug !== post.slug)
    .slice(0, 2);

  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || profileData.domain;
  const articleUrl = `${siteUrl}/blog/${post.slug}`;

  return (
    <SectionWrapper surface="primary">
      <Container>
        <div className="mx-auto max-w-4xl">
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 text-xs font-medium text-[#C4B5FD] transition hover:text-white sm:text-sm"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Back to All Articles</span>
          </Link>

          <header className="mt-6">
            <Badge variant="accent">{post.category}</Badge>
            <h1 className="mt-4 text-3xl font-bold tracking-tight text-white sm:text-5xl sm:leading-[1.12]">
              {post.title}
            </h1>
            {post.subtitle ? (
              <p className="mt-4 text-lg leading-relaxed text-[#A1A1AA]">
                {post.subtitle}
              </p>
            ) : null}

            <div className="mt-6 flex flex-wrap items-center gap-5 text-xs text-[#A1A1AA] sm:text-sm">
              <span className="inline-flex items-center gap-1.5 text-zinc-200">
                <User className="h-4 w-4 text-[#C4B5FD]" />
                {post.author}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Calendar className="h-4 w-4 text-[#C4B5FD]" />
                {formatDate(post.publishedAt)}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Clock className="h-4 w-4 text-[#C4B5FD]" />
                {post.readingTime}
              </span>
            </div>
          </header>

          <div className="glass-surface mt-8 overflow-hidden rounded-3xl p-2">
            <div className="relative aspect-[16/9] w-full overflow-hidden rounded-2xl bg-[#0B0B19]">
              <Image
                src={post.coverImage}
                alt={post.title}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 900px"
                className="object-cover"
              />
            </div>
          </div>

          <div className="mt-10 grid gap-8 lg:grid-cols-12">
            {post.headings.length > 0 ? (
              <aside className="lg:order-2 lg:col-span-4">
                <div className="glass-surface sticky top-28 rounded-2xl p-5">
                  <p className="text-xs font-semibold uppercase tracking-widest text-[#C4B5FD]">
                    Table of Contents
                  </p>
                  <nav aria-label="Table of Contents" className="mt-3">
                    <ul className="space-y-2 text-xs sm:text-sm">
                      {post.headings.map((h) => (
                        <li
                          key={h.id}
                          className={h.level === 3 ? "pl-3.5" : undefined}
                        >
                          <a
                            href={`#${h.id}`}
                            className="block text-[#A1A1AA] transition hover:text-white"
                          >
                            {h.text}
                          </a>
                        </li>
                      ))}
                    </ul>
                  </nav>
                </div>
              </aside>
            ) : null}

            <article
              className={`space-y-6 text-base leading-relaxed text-zinc-300 ${
                post.headings.length > 0 ? "lg:order-1 lg:col-span-8" : "lg:col-span-12"
              }`}
            >
              <ReactMarkdown
                remarkPlugins={[remarkGfm]}
                components={{
                  h2: ({ children }) => {
                    const text = String(children);
                    return (
                      <h2
                        id={slugifyHeading(text)}
                        className="scroll-mt-28 pt-4 text-2xl font-bold tracking-tight text-white"
                      >
                        {children}
                      </h2>
                    );
                  },
                  h3: ({ children }) => {
                    const text = String(children);
                    return (
                      <h3
                        id={slugifyHeading(text)}
                        className="scroll-mt-28 pt-2 text-xl font-semibold text-[#C4B5FD]"
                      >
                        {children}
                      </h3>
                    );
                  },
                  p: ({ children }) => (
                    <p className="leading-relaxed text-[#A1A1AA] sm:text-[1.04rem]">
                      {children}
                    </p>
                  ),
                  ul: ({ children }) => (
                    <ul className="space-y-2.5 pl-5 list-disc text-[#A1A1AA]">
                      {children}
                    </ul>
                  ),
                  strong: ({ children }) => (
                    <strong className="font-semibold text-white">
                      {children}
                    </strong>
                  ),
                  code: ({ children }) => (
                    <code className="rounded bg-[#151529] px-1.5 py-0.5 font-mono text-sm text-[#C4B5FD]">
                      {children}
                    </code>
                  ),
                }}
              >
                {post.content}
              </ReactMarkdown>
            </article>
          </div>

          <div className="mt-12">
            <ShareArticleBar title={post.title} url={articleUrl} />
          </div>

          {related.length > 0 ? (
            <div className="mt-14 border-t border-white/[0.08] pt-10">
              <h2 className="text-2xl font-bold text-white">
                Related Articles
              </h2>
              <div className="mt-6 grid gap-6 md:grid-cols-2">
                {related.map((r) => (
                  <BlogCard key={r.slug} post={r} />
                ))}
              </div>
            </div>
          ) : null}
        </div>
      </Container>
    </SectionWrapper>
  );
}
