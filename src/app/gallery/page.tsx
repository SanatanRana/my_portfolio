import type { Metadata } from "next";
import { Camera } from "lucide-react";
import { galleryItems } from "@/data/gallery";
import { Container, SectionWrapper } from "@/components/layout/Container";
import { Badge } from "@/components/ui/Primitives";
import { GalleryGrid } from "@/components/media/GalleryGrid";

export const metadata: Metadata = {
  title: "Photo Gallery",
  description:
    "Photo gallery of Sanatan Rana across professional moments, NCC events, travel, business, and personal memories.",
  alternates: { canonical: "/gallery" },
};

export default function GalleryPage() {
  return (
    <SectionWrapper surface="primary">
      <Container>
        <div className="max-w-3xl">
          <Badge variant="accent">
            <Camera className="h-3.5 w-3.5" />
            <span>Visual Archive</span>
          </Badge>
          <h1 className="mt-4 text-4xl font-bold tracking-tight text-white sm:text-5xl">
            Life Beyond Work.
          </h1>
          <p className="mt-4 text-base leading-relaxed text-[#A1A1AA] sm:text-lg">
            Moments from professional milestones, NCC &amp; campus events,
            travel, business explorations, and everyday memories. Click any
            frame to open the keyboard- and touch-friendly lightbox.
          </p>
        </div>

        <div className="mt-10">
          <GalleryGrid items={galleryItems} />
        </div>
      </Container>
    </SectionWrapper>
  );
}
