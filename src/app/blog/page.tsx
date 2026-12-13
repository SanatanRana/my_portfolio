import type { Metadata } from "next";
import { BookOpen } from "lucide-react";
import { getAllBlogPosts } from "@/lib/blog";
import { Container, SectionWrapper } from "@/components/layout/Container";
import { Badge } from "@/components/ui/Primitives";
import { BlogClient } from "@/components/sections/BlogClient";

export const metadata: Metadata = {
  title: "Blog",
  description:
    "Thoughts, ideas, and technical articles by Sanatan Rana on programming, software engineering, entrepreneurship, and learning.",
  alternates: { canonical: "/blog" },
};

export default function BlogPage() {
  const posts = getAllBlogPosts();

  return (
    <SectionWrapper surface="primary">
      <Container>
        <div className="max-w-3xl">
          <Badge variant="accent">
            <BookOpen className="h-3.5 w-3.5" />
            <span>Knowledge Sharing</span>
          </Badge>
          <h1 className="mt-4 text-4xl font-bold tracking-tight text-white sm:text-5xl">
            Thoughts, Ideas &amp; Experiences.
          </h1>
          <p className="mt-4 text-base leading-relaxed text-[#A1A1AA] sm:text-lg">
            Writing about Java, Spring Boot, React, software architecture,
            entrepreneurship, and lessons learned while building.
          </p>
        </div>

        <div className="mt-10">
          <BlogClient posts={posts} />
        </div>
      </Container>
    </SectionWrapper>
  );
}
