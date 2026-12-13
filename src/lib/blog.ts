import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { BlogCategory, BlogPost, BlogPostMeta, TocHeading } from "@/types";
import { slugifyHeading } from "@/lib/utils";

const BLOG_DIR = path.join(process.cwd(), "src", "content", "blog");

function estimateReadingTime(markdown: string): string {
  const words = markdown
    .replace(/```[\s\S]*?```/g, " ")
    .replace(/[#>*`_\-\[\]()]/g, " ")
    .trim()
    .split(/\s+/)
    .filter(Boolean).length;
  const minutes = Math.max(1, Math.ceil(words / 200));
  return `${minutes} min read`;
}

function extractHeadings(markdown: string): TocHeading[] {
  const headings: TocHeading[] = [];
  const lines = markdown.split(/\r?\n/);
  let inCodeBlock = false;

  for (const rawLine of lines) {
    const line = rawLine.trim();
    if (line.startsWith("```")) {
      inCodeBlock = !inCodeBlock;
      continue;
    }
    if (inCodeBlock) continue;

    const h2 = line.match(/^##\s+(.+)$/);
    if (h2) {
      const text = h2[1].trim();
      headings.push({ id: slugifyHeading(text), text, level: 2 });
      continue;
    }
    const h3 = line.match(/^###\s+(.+)$/);
    if (h3) {
      const text = h3[1].trim();
      headings.push({ id: slugifyHeading(text), text, level: 3 });
    }
  }
  return headings;
}

export function getAllBlogPosts(): BlogPostMeta[] {
  if (!fs.existsSync(BLOG_DIR)) return [];
  const files = fs
    .readdirSync(BLOG_DIR)
    .filter((file) => file.endsWith(".mdx") || file.endsWith(".md"));

  const posts = files.map((filename) => {
    const slug = filename.replace(/\.(mdx|md)$/, "");
    const raw = fs.readFileSync(path.join(BLOG_DIR, filename), "utf8");
    const { data, content } = matter(raw);

    return {
      slug,
      title: String(data.title ?? slug),
      subtitle: String(data.subtitle ?? ""),
      description: String(data.description ?? ""),
      category: (data.category as BlogCategory) ?? "Technology",
      publishedAt: String(data.publishedAt ?? "2026-01-01"),
      coverImage: String(
        data.coverImage ?? "/images/projects/bloghub.svg"
      ),
      author: String(data.author ?? "Sanatan Rana"),
      featured: Boolean(data.featured),
      readingTime: estimateReadingTime(content),
      tags: Array.isArray(data.tags) ? data.tags.map(String) : [],
    } satisfies BlogPostMeta;
  });

  return posts.sort(
    (a, b) =>
      new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime()
  );
}

export function getBlogPostBySlug(slug: string): BlogPost | null {
  const mdxPath = path.join(BLOG_DIR, `${slug}.mdx`);
  const mdPath = path.join(BLOG_DIR, `${slug}.md`);
  const targetPath = fs.existsSync(mdxPath)
    ? mdxPath
    : fs.existsSync(mdPath)
      ? mdPath
      : null;

  if (!targetPath) return null;

  const raw = fs.readFileSync(targetPath, "utf8");
  const { data, content } = matter(raw);

  return {
    slug,
    title: String(data.title ?? slug),
    subtitle: String(data.subtitle ?? ""),
    description: String(data.description ?? ""),
    category: (data.category as BlogCategory) ?? "Technology",
    publishedAt: String(data.publishedAt ?? "2026-01-01"),
    coverImage: String(data.coverImage ?? "/images/projects/bloghub.svg"),
    author: String(data.author ?? "Sanatan Rana"),
    featured: Boolean(data.featured),
    readingTime: estimateReadingTime(content),
    tags: Array.isArray(data.tags) ? data.tags.map(String) : [],
    content,
    headings: extractHeadings(content),
  };
}

export const blogCategories: ("All" | BlogCategory)[] = [
  "All",
  "Technology",
  "Programming",
  "Business",
  "Entrepreneurship",
  "Career",
  "Personal Experiences",
];
