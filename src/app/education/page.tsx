import type { Metadata } from "next";
import Image from "next/image";
import { GraduationCap, FileText, Download } from "lucide-react";
import { educationData } from "@/data/education";
import { profileData } from "@/data/profile";
import { Container, SectionWrapper } from "@/components/layout/Container";
import { Badge } from "@/components/ui/Primitives";
import { Button } from "@/components/ui/Button";
import { EducationCard } from "@/components/cards/EducationCard";
import { RevealOnScroll } from "@/components/animations/MotionPrimitives";

export const metadata: Metadata = {
  title: "Education",
  description:
    "Academic background of Sanatan Rana: B.Tech CSE at OIST Bhopal (8.06/10 CGPA), Class XII (84.6%), and Class X (83.8%).",
  alternates: { canonical: "/education" },
};

export default function EducationPage() {
  return (
    <SectionWrapper surface="primary">
      <Container>
        <div className="max-w-3xl">
          <Badge variant="accent">
            <GraduationCap className="h-3.5 w-3.5" />
            <span>Academic Background</span>
          </Badge>
          <h1 className="mt-4 text-4xl font-bold tracking-tight text-white sm:text-5xl">
            Education
          </h1>
          <p className="mt-4 text-base leading-relaxed text-[#A1A1AA] sm:text-lg">
            Formal academic qualifications from Oriental Institute of Science
            &amp; Technology, Bhopal and Keshav English Higher Secondary School,
            Waraseoni.
          </p>
        </div>

        <div className="mt-12 space-y-6">
          {educationData.map((item, idx) => (
            <RevealOnScroll key={item.id} delay={idx * 0.08}>
              <div className="grid items-stretch gap-5 lg:grid-cols-12">
                <div className="lg:col-span-8">
                  <EducationCard item={item} />
                </div>

                <div className="glass-surface flex flex-col justify-between rounded-2xl p-5 lg:col-span-4">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-widest text-[#C4B5FD]">
                      Document / Certificate Preview
                    </p>
                    {item.certificateImage ? (
                      <div className="relative mt-3 aspect-[16/10] w-full overflow-hidden rounded-xl border border-white/10 bg-[#0B0B19]">
                        <Image
                          src={item.certificateImage}
                          alt={`${item.degree} certificate preview`}
                          fill
                          sizes="(max-width: 1024px) 100vw, 350px"
                          className="object-cover"
                        />
                      </div>
                    ) : null}
                  </div>

                  <div className="mt-4 flex items-center justify-between gap-2 border-t border-white/[0.06] pt-3">
                    <span className="inline-flex items-center gap-1.5 text-xs text-[#A1A1AA]">
                      <FileText className="h-3.5 w-3.5 text-[#C4B5FD]" />
                      {item.documentUrl ? "Document ready" : "PDF slot ready"}
                    </span>
                    {item.documentUrl ? (
                      <Button href={item.documentUrl} download size="sm" variant="secondary">
                        <Download className="h-3.5 w-3.5" />
                        <span>Download</span>
                      </Button>
                    ) : null}
                  </div>
                </div>
              </div>
            </RevealOnScroll>
          ))}
        </div>

        <div className="mt-10 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-[#8B5CF6]/30 bg-[#101020]/80 p-6">
          <div>
            <p className="text-sm font-semibold text-white">
              Looking for a concise summary?
            </p>
            <p className="mt-1 text-xs text-[#A1A1AA]">
              Download the resume PDF or view technical skills and projects.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Button href={profileData.resumeUrl} download variant="primary" size="sm">
              <Download className="h-4 w-4" />
              <span>Download Resume</span>
            </Button>
            <Button href="/skills" variant="secondary" size="sm">
              <span>Explore Skills</span>
            </Button>
          </div>
        </div>
      </Container>
    </SectionWrapper>
  );
}
