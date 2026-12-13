import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, Compass, ExternalLink, Rocket, Target } from "lucide-react";
import { businessVentures } from "@/data/business";
import { Container, SectionWrapper } from "@/components/layout/Container";
import { Badge } from "@/components/ui/Primitives";
import { Button } from "@/components/ui/Button";
import { isSafeExternalUrl } from "@/lib/utils";

export function generateStaticParams() {
  return businessVentures.map((b) => ({ slug: b.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const venture = businessVentures.find((b) => b.slug === slug);
  if (!venture) return { title: "Venture Not Found" };

  return {
    title: venture.name,
    description: venture.description,
    alternates: { canonical: `/business/${venture.slug}` },
  };
}

export default async function BusinessDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const venture = businessVentures.find((b) => b.slug === slug);
  if (!venture) notFound();

  const hasWeb = isSafeExternalUrl(venture.websiteUrl);
  const hasSocial = isSafeExternalUrl(venture.socialUrl);

  return (
    <SectionWrapper surface="primary">
      <Container>
        <Link
          href="/business"
          className="inline-flex items-center gap-2 text-xs font-medium text-[#C4B5FD] transition hover:text-white sm:text-sm"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Back to Business &amp; Ventures</span>
        </Link>

        <div className="mt-6 flex flex-wrap items-start justify-between gap-6">
          <div className="max-w-3xl">
            <div className="flex flex-wrap gap-2">
              <Badge variant="accent">{venture.category}</Badge>
              <Badge variant="blue">{venture.status}</Badge>
              {venture.isSampleTemplate ? (
                <Badge variant="warning">Sample Template</Badge>
              ) : null}
            </div>
            <h1 className="mt-4 text-3xl font-bold tracking-tight text-white sm:text-5xl">
              {venture.name}
            </h1>
            <p className="mt-4 text-base leading-relaxed text-[#A1A1AA] sm:text-lg">
              {venture.description}
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            {hasWeb ? (
              <Button href={venture.websiteUrl} external variant="primary">
                <span>Visit Website</span>
                <ExternalLink className="h-4 w-4" />
              </Button>
            ) : null}
            {hasSocial ? (
              <Button href={venture.socialUrl} external variant="secondary">
                <span>Visit Channel</span>
                <ExternalLink className="h-4 w-4" />
              </Button>
            ) : null}
          </div>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-2">
          <div className="glass-surface rounded-2xl p-6 sm:p-8">
            <h2 className="flex items-center gap-2 text-lg font-bold text-white">
              <Compass className="h-5 w-5 text-[#C4B5FD]" />
              <span>Vision</span>
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#A1A1AA] sm:text-base">
              {venture.vision}
            </p>
          </div>
          <div className="glass-surface rounded-2xl p-6 sm:p-8">
            <h2 className="flex items-center gap-2 text-lg font-bold text-white">
              <Target className="h-5 w-5 text-[#C4B5FD]" />
              <span>Mission</span>
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#A1A1AA] sm:text-base">
              {venture.mission}
            </p>
          </div>
        </div>

        <div className="mt-8 grid gap-6 lg:grid-cols-2">
          <div className="glass-surface rounded-2xl p-6 sm:p-8">
            <h2 className="flex items-center gap-2 text-lg font-bold text-white">
              <Rocket className="h-5 w-5 text-[#C4B5FD]" />
              <span>Products &amp; Services</span>
            </h2>
            <ul className="mt-4 space-y-3">
              {venture.offerings.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 text-sm text-[#A1A1AA]"
                >
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#8B5CF6]" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="glass-surface rounded-2xl p-6 sm:p-8">
            <h2 className="text-lg font-bold text-white">
              Current Developments
            </h2>
            <ul className="mt-4 space-y-3">
              {venture.currentDevelopments.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 text-sm text-[#A1A1AA]"
                >
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#3B82F6]" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {venture.gallery.length > 0 ? (
          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {venture.gallery.map((img) => (
              <figure
                key={img.caption}
                className="glass-surface overflow-hidden rounded-2xl p-2"
              >
                <div className="relative aspect-[16/9] w-full overflow-hidden rounded-xl bg-[#0B0B19]">
                  <Image
                    src={img.src}
                    alt={img.caption}
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-cover"
                  />
                </div>
                <figcaption className="px-2 pb-1 pt-2.5 text-xs text-[#A1A1AA]">
                  {img.caption}
                </figcaption>
              </figure>
            ))}
          </div>
        ) : null}
      </Container>
    </SectionWrapper>
  );
}
