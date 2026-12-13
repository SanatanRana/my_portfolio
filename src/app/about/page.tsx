import type { Metadata } from "next";
import Image from "next/image";
import { ArrowRight, Compass, Cpu, Lightbulb, Rocket, User } from "lucide-react";
import { profileData } from "@/data/profile";
import { Container, SectionWrapper } from "@/components/layout/Container";
import { Badge } from "@/components/ui/Primitives";
import { Button } from "@/components/ui/Button";
import { ProfileImage } from "@/components/media/ProfileImage";
import { RevealOnScroll } from "@/components/animations/MotionPrimitives";

export const metadata: Metadata = {
  title: "About Me",
  description:
    "Learn about Sanatan Rana — Computer Science graduate, software developer, and aspiring entrepreneur from Madhya Pradesh, India.",
  alternates: { canonical: "/about" },
};

const storyPillars = [
  {
    title: "My Interest in Technology",
    icon: Cpu,
    content: profileData.about.technologyInterest,
  },
  {
    title: "My Entrepreneurial Mindset",
    icon: Rocket,
    content: profileData.about.entrepreneurialMindset,
  },
  {
    title: "My Personal Philosophy",
    icon: Lightbulb,
    content: profileData.about.philosophy,
  },
  {
    title: "What I Am Working Toward",
    icon: Compass,
    content: profileData.about.workingToward,
  },
];

export default function AboutPage() {
  return (
    <>
      <SectionWrapper surface="primary">
        <Container>
          <div className="grid items-center gap-12 lg:grid-cols-12">
            <RevealOnScroll className="lg:col-span-7">
              <Badge variant="accent">
                <User className="h-3.5 w-3.5" />
                <span>About Sanatan Rana</span>
              </Badge>
              <h1 className="mt-4 text-4xl font-bold tracking-tight text-white sm:text-5xl">
                Who I Am.
              </h1>
              <p className="text-gradient-accent mt-3 text-lg font-semibold sm:text-xl">
                {profileData.brandStatement}
              </p>
              <p className="mt-5 text-base leading-relaxed text-[#A1A1AA] sm:text-lg">
                {profileData.about.whoIAm}
              </p>

              <div className="mt-8 rounded-2xl border border-white/10 bg-[#101020]/80 p-6">
                <h2 className="text-sm font-semibold uppercase tracking-widest text-[#C4B5FD]">
                  My Background
                </h2>
                <p className="mt-2.5 text-sm leading-relaxed text-[#A1A1AA] sm:text-base">
                  {profileData.about.background}
                </p>
              </div>
            </RevealOnScroll>

            <RevealOnScroll delay={0.1} className="lg:col-span-5">
              <ProfileImage />
            </RevealOnScroll>
          </div>
        </Container>
      </SectionWrapper>

      <SectionWrapper surface="secondary">
        <Container>
          <div className="grid items-center gap-10 lg:grid-cols-12">
            <RevealOnScroll className="order-2 lg:order-1 lg:col-span-5">
              <div className="glass-surface overflow-hidden rounded-3xl p-2.5">
                <div className="relative aspect-[4/5] w-full overflow-hidden rounded-2xl bg-[#0B0B19]">
                  <Image
                    src={profileData.secondaryPortrait.src}
                    alt={profileData.secondaryPortrait.alt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 450px"
                    className="object-cover object-[50%_30%]"
                  />
                </div>
                <div className="px-3 pb-1 pt-3 text-xs text-[#A1A1AA]">
                  At campus — &ldquo;Be the change you want to see.&rdquo;
                </div>
              </div>
            </RevealOnScroll>

            <RevealOnScroll delay={0.08} className="order-1 lg:order-2 lg:col-span-7">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C4B5FD]">
                Personal Narrative
              </p>
              <h2 className="mt-2 text-3xl font-bold text-white sm:text-4xl">
                My Story
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#A1A1AA] sm:text-lg">
                {profileData.about.story}
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <Button href="/journey" variant="primary">
                  <span>Explore My Journey</span>
                  <ArrowRight className="h-4 w-4" />
                </Button>
                <Button href="/projects" variant="secondary">
                  <span>See My Projects</span>
                </Button>
              </div>
            </RevealOnScroll>
          </div>
        </Container>
      </SectionWrapper>

      <SectionWrapper surface="primary">
        <Container>
          <div className="grid gap-6 md:grid-cols-2">
            {storyPillars.map((pillar, idx) => {
              const Icon = pillar.icon;
              return (
                <RevealOnScroll key={pillar.title} delay={idx * 0.06}>
                  <article className="glass-surface glass-surface-hover h-full rounded-2xl p-6 sm:p-8">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#8B5CF6]/40 bg-[#8B5CF6]/15 text-[#C4B5FD]">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h2 className="mt-4 text-xl font-bold text-white">
                      {pillar.title}
                    </h2>
                    <p className="mt-3 text-sm leading-relaxed text-[#A1A1AA] sm:text-base">
                      {pillar.content}
                    </p>
                  </article>
                </RevealOnScroll>
              );
            })}
          </div>
        </Container>
      </SectionWrapper>
    </>
  );
}
