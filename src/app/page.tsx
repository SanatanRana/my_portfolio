import React from "react";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  Compass,
  GraduationCap,
  Rocket,
  Sparkles,
  Target,
  Trophy,
} from "lucide-react";
import { profileData } from "@/data/profile";
import { journeyMilestones } from "@/data/journey";
import { educationData } from "@/data/education";
import { skillCategories } from "@/data/skills";
import { projectsData } from "@/data/projects";
import { businessVentures } from "@/data/business";
import { goalsData } from "@/data/goals";
import { galleryItems } from "@/data/gallery";
import { achievementsData } from "@/data/achievements";
import { socialLinks } from "@/data/social-links";
import { getAllBlogPosts } from "@/lib/blog";
import { Container, SectionWrapper } from "@/components/layout/Container";
import { Badge, SectionHeading } from "@/components/ui/Primitives";
import { Button } from "@/components/ui/Button";
import { HeroSection } from "@/components/sections/HeroSection";
import { ProjectCard } from "@/components/cards/ProjectCard";
import { BusinessCard } from "@/components/cards/BusinessCard";
import { SocialCard } from "@/components/cards/SocialCard";
import { SkillCard } from "@/components/cards/SkillCard";
import { BlogCard } from "@/components/cards/BlogCard";
import {
  RevealOnScroll,
  StaggerContainer,
  StaggerItem,
} from "@/components/animations/MotionPrimitives";

export default function HomePage() {
  const featuredProjects = projectsData.filter((p) => p.featured).slice(0, 4);
  const latestPosts = getAllBlogPosts().slice(0, 3);
  const previewGallery = galleryItems.slice(0, 4);
  const previewAchievements = achievementsData.slice(0, 3);

  return (
    <>
      {/* 1. Hero */}
      <HeroSection />

      {/* 2. About Preview — Editorial Asymmetric Split */}
      <SectionWrapper surface="secondary" id="about-preview">
        <Container>
          <div className="grid items-center gap-10 lg:grid-cols-12">
            <RevealOnScroll className="lg:col-span-7">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C4B5FD]">
                About Me
              </p>
              <h2 className="mt-2.5 text-3xl font-bold tracking-tight text-white sm:text-4xl">
                More Than Just a Developer.
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#A1A1AA] sm:text-lg">
                {profileData.about.whoIAm}
              </p>
              <p className="mt-3 text-sm leading-relaxed text-[#A1A1AA] sm:text-base">
                {profileData.about.entrepreneurialMindset}
              </p>
              <div className="mt-7 flex flex-wrap items-center gap-4">
                <Button href="/about" variant="primary">
                  <span>Discover My Story</span>
                  <ArrowRight className="h-4 w-4" />
                </Button>
                <span className="text-xs italic text-[#C4B5FD]">
                  &ldquo;{profileData.tagline}&rdquo;
                </span>
              </div>
            </RevealOnScroll>

            <RevealOnScroll delay={0.1} className="lg:col-span-5">
              <div className="glass-surface rounded-3xl p-6 sm:p-7">
                <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-[#C4B5FD]">
                  <Sparkles className="h-4 w-4" />
                  <span>Current Focus</span>
                </div>
                <dl className="mt-5 space-y-4">
                  <div className="border-b border-white/[0.07] pb-3.5">
                    <dt className="text-xs uppercase tracking-wider text-[#A1A1AA]">
                      Building
                    </dt>
                    <dd className="mt-1 text-sm font-medium text-white">
                      {profileData.currentFocus.building}
                    </dd>
                  </div>
                  <div className="border-b border-white/[0.07] pb-3.5">
                    <dt className="text-xs uppercase tracking-wider text-[#A1A1AA]">
                      Exploring
                    </dt>
                    <dd className="mt-1 text-sm font-medium text-white">
                      {profileData.currentFocus.exploring}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs uppercase tracking-wider text-[#A1A1AA]">
                      Open To
                    </dt>
                    <dd className="mt-1 text-sm font-medium text-white">
                      {profileData.currentFocus.openTo}
                    </dd>
                  </div>
                </dl>
              </div>
            </RevealOnScroll>
          </div>
        </Container>
      </SectionWrapper>

      {/* 3. Journey Preview — Horizontal Timeline Ribbon */}
      <SectionWrapper surface="primary" id="journey-preview">
        <Container>
          <SectionHeading
            eyebrow="Timeline"
            title="My Journey So Far."
            description="Key milestones shaping my academic background, software craft, and entrepreneurial vision."
            action={
              <Button href="/journey" variant="secondary">
                <span>Full Journey</span>
                <ArrowRight className="h-4 w-4" />
              </Button>
            }
          />

          <StaggerContainer className="grid gap-4 md:grid-cols-3 lg:grid-cols-5">
            {journeyMilestones.map((item) => (
              <StaggerItem key={item.id}>
                <div className="glass-surface glass-surface-hover flex h-full flex-col justify-between rounded-2xl p-5">
                  <div>
                    <Badge variant={item.highlight ? "accent" : "blue"}>
                      {item.year}
                    </Badge>
                    <h3 className="mt-3.5 text-base font-bold text-white">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-[#A1A1AA]">
                      {item.subtitle}
                    </p>
                  </div>
                  {item.achievement ? (
                    <p className="mt-4 border-t border-white/[0.06] pt-3 text-[11px] font-medium text-[#C4B5FD]">
                      {item.achievement}
                    </p>
                  ) : null}
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </Container>
      </SectionWrapper>

      {/* 4. Education Preview — Editorial Ledger */}
      <SectionWrapper surface="secondary" id="education-preview">
        <Container>
          <SectionHeading
            eyebrow="Academic Foundation"
            title="Education"
            description="Verified academic track from Waraseoni to Bhopal."
            action={
              <Button href="/education" variant="secondary">
                <span>View Education</span>
                <ArrowRight className="h-4 w-4" />
              </Button>
            }
          />

          <div className="grid gap-5 lg:grid-cols-3">
            {educationData.map((edu, index) => (
              <RevealOnScroll key={edu.id} delay={index * 0.07}>
                <div className="glass-surface glass-surface-hover flex h-full flex-col justify-between rounded-2xl p-6">
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#C4B5FD]">
                        <GraduationCap className="h-4 w-4" />
                        {edu.period}
                      </span>
                      <Badge variant="blue">
                        {edu.scoreLabel}: {edu.scoreValue}
                      </Badge>
                    </div>
                    <h3 className="mt-4 text-lg font-bold text-white">
                      {edu.degree}
                    </h3>
                    <p className="mt-1 text-sm text-zinc-300">
                      {edu.institution}
                    </p>
                    <p className="text-xs text-[#A1A1AA]">{edu.location}</p>
                  </div>
                  <p className="mt-5 border-t border-white/[0.06] pt-3 text-xs leading-relaxed text-[#A1A1AA]">
                    {edu.highlights[0]}
                  </p>
                </div>
              </RevealOnScroll>
            ))}
          </div>
        </Container>
      </SectionWrapper>

      {/* 5. Skills Preview */}
      <SectionWrapper surface="primary" id="skills-preview">
        <Container>
          <SectionHeading
            eyebrow="Capabilities"
            title="Skills & Technologies"
            description="Practical engineering stack across Java, Spring Boot, React, SQL, and core computer science."
            action={
              <Button href="/skills" variant="secondary">
                <span>All Skill Categories</span>
                <ArrowRight className="h-4 w-4" />
              </Button>
            }
          />

          <StaggerContainer className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {skillCategories.slice(0, 3).map((category) => (
              <StaggerItem key={category.id}>
                <SkillCard category={category} />
              </StaggerItem>
            ))}
          </StaggerContainer>
        </Container>
      </SectionWrapper>

      {/* 6. Featured Projects — Spotlight + Grid */}
      <SectionWrapper surface="secondary" id="projects-preview">
        <Container>
          <SectionHeading
            eyebrow="Selected Work"
            title="Things I've Built."
            description="Full-stack, backend, and web applications engineered for real workflows."
            action={
              <Button href="/projects" variant="primary">
                <span>All Projects</span>
                <ArrowRight className="h-4 w-4" />
              </Button>
            }
          />

          <div className="space-y-6">
            {featuredProjects[0] ? (
              <RevealOnScroll>
                <ProjectCard
                  project={featuredProjects[0]}
                  featuredLayout
                />
              </RevealOnScroll>
            ) : null}

            <StaggerContainer className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {featuredProjects.slice(1).map((project) => (
                <StaggerItem key={project.slug}>
                  <ProjectCard project={project} />
                </StaggerItem>
              ))}
            </StaggerContainer>
          </div>
        </Container>
      </SectionWrapper>

      {/* 7. Business Preview */}
      <SectionWrapper surface="primary" id="business-preview">
        <Container>
          <SectionHeading
            eyebrow="Entrepreneurship"
            title="Beyond Technology — Exploring Business."
            description="Combining technical execution with business experiments, startup thinking, and value creation."
            action={
              <Button href="/business" variant="secondary">
                <span>Business &amp; Ventures</span>
                <ArrowRight className="h-4 w-4" />
              </Button>
            }
          />

          <div className="grid gap-6 md:grid-cols-2">
            {businessVentures.map((venture) => (
              <RevealOnScroll key={venture.slug}>
                <BusinessCard venture={venture} />
              </RevealOnScroll>
            ))}
          </div>
        </Container>
      </SectionWrapper>

      {/* 8. Goals Preview — Three-Pillar Vision */}
      <SectionWrapper surface="secondary" id="goals-preview">
        <Container>
          <SectionHeading
            eyebrow="Direction"
            title="Dream Big. Work Hard. Build Something Meaningful."
            description="Clear short-term and long-term commitments across engineering, entrepreneurship, and personal growth."
            action={
              <Button href="/goals" variant="secondary">
                <span>Explore Goals</span>
                <ArrowRight className="h-4 w-4" />
              </Button>
            }
          />

          <div className="grid gap-6 lg:grid-cols-3">
            {(["Professional", "Entrepreneurship", "Personal"] as const).map(
              (pillar, idx) => {
                const items = goalsData
                  .filter((g) => g.category === pillar)
                  .slice(0, 3);
                const Icon =
                  pillar === "Professional"
                    ? Compass
                    : pillar === "Entrepreneurship"
                      ? Rocket
                      : Target;
                return (
                  <RevealOnScroll key={pillar} delay={idx * 0.08}>
                    <div className="glass-surface h-full rounded-2xl p-6">
                      <div className="flex items-center gap-3">
                        <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#8B5CF6]/40 bg-[#8B5CF6]/15 text-[#C4B5FD]">
                          <Icon className="h-5 w-5" />
                        </div>
                        <h3 className="text-lg font-bold text-white">
                          {pillar}
                        </h3>
                      </div>
                      <ul className="mt-5 space-y-3">
                        {items.map((goal) => (
                          <li
                            key={goal.id}
                            className="rounded-xl border border-white/[0.06] bg-[#0B0B19]/80 p-3.5"
                          >
                            <p className="text-sm font-semibold text-white">
                              {goal.title}
                            </p>
                            <p className="mt-1 text-xs leading-relaxed text-[#A1A1AA]">
                              {goal.description}
                            </p>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </RevealOnScroll>
                );
              }
            )}
          </div>
        </Container>
      </SectionWrapper>

      {/* 9. Photo Gallery Preview */}
      <SectionWrapper surface="primary" id="gallery-preview">
        <Container>
          <SectionHeading
            eyebrow="Visual Moments"
            title="Life Beyond Work."
            description="Curated frames across professional life, NCC, events, travel, and personal memories."
            action={
              <Button href="/gallery" variant="secondary">
                <span>Open Gallery</span>
                <ArrowRight className="h-4 w-4" />
              </Button>
            }
          />

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {previewGallery.map((item, idx) => (
              <RevealOnScroll key={item.id} delay={idx * 0.06}>
                <Link
                  href="/gallery"
                  className="glass-surface glass-surface-hover group relative block aspect-[4/5] overflow-hidden rounded-2xl"
                >
                  <Image
                    src={item.src}
                    alt={item.title}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    style={{
                      objectPosition: item.objectPosition ?? "50% 50%",
                    }}
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#070711] via-[#070711]/20 to-transparent" />
                  <div className="absolute inset-x-0 bottom-0 p-4">
                    <Badge variant="accent">{item.category}</Badge>
                    <p className="mt-2 text-sm font-semibold text-white">
                      {item.title}
                    </p>
                  </div>
                </Link>
              </RevealOnScroll>
            ))}
          </div>
        </Container>
      </SectionWrapper>

      {/* 10. Social Media */}
      <SectionWrapper surface="secondary" id="social-preview">
        <Container>
          <SectionHeading
            eyebrow="Online Presence"
            title="Let's Connect Across the Internet."
            description="Follow verified platforms and upcoming channels in one centralized hub."
          />

          <StaggerContainer className="grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
            {socialLinks.map((item) => (
              <StaggerItem key={item.platform}>
                <SocialCard item={item} />
              </StaggerItem>
            ))}
          </StaggerContainer>
        </Container>
      </SectionWrapper>

      {/* 11. Achievements Preview */}
      <SectionWrapper surface="primary" id="achievements-preview">
        <Container>
          <SectionHeading
            eyebrow="Recognition & Milestones"
            title="Achievements"
            description="Academic honors, project deployments, and upcoming NCC & technical certificates."
            action={
              <Button href="/achievements" variant="secondary">
                <span>View Achievements</span>
                <ArrowRight className="h-4 w-4" />
              </Button>
            }
          />

          <div className="grid gap-5 md:grid-cols-3">
            {previewAchievements.map((ach, idx) => (
              <RevealOnScroll key={ach.id} delay={idx * 0.06}>
                <div className="glass-surface glass-surface-hover h-full rounded-2xl p-6">
                  <div className="flex items-center justify-between gap-2">
                    <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#8B5CF6]/40 bg-[#8B5CF6]/15 text-[#C4B5FD]">
                      <Trophy className="h-4 w-4" />
                    </span>
                    <Badge variant="subtle">{ach.date}</Badge>
                  </div>
                  <h3 className="mt-4 text-base font-bold text-white">
                    {ach.title}
                  </h3>
                  <p className="mt-1 text-xs font-medium text-[#C4B5FD]">
                    {ach.organization}
                  </p>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#A1A1AA]">
                    {ach.description}
                  </p>
                </div>
              </RevealOnScroll>
            ))}
          </div>
        </Container>
      </SectionWrapper>

      {/* 12. Blog Preview */}
      <SectionWrapper surface="secondary" id="blog-preview">
        <Container>
          <SectionHeading
            eyebrow="Writing & Notes"
            title="Thoughts, Ideas & Experiences."
            description="Articles on Java, Spring Boot, React, software engineering, and entrepreneurial thinking."
            action={
              <Button href="/blog" variant="secondary">
                <span>Read All Articles</span>
                <ArrowRight className="h-4 w-4" />
              </Button>
            }
          />

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {latestPosts.map((post, idx) => (
              <RevealOnScroll key={post.slug} delay={idx * 0.07}>
                <BlogCard post={post} />
              </RevealOnScroll>
            ))}
          </div>
        </Container>
      </SectionWrapper>

      {/* 13. Contact CTA */}
      <SectionWrapper surface="primary" id="contact-cta">
        <Container>
          <RevealOnScroll>
            <div className="glass-surface relative overflow-hidden rounded-3xl border border-[#8B5CF6]/35 px-6 py-14 text-center sm:px-12 sm:py-20">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute left-1/2 top-0 -z-10 h-64 w-96 -translate-x-1/2 rounded-full bg-gradient-to-r from-[#8B5CF6]/30 to-[#3B82F6]/30 blur-3xl"
              />
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#C4B5FD]">
                Get In Touch
              </p>
              <h2 className="mx-auto mt-3 max-w-2xl text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
                Let&apos;s Build Something Amazing Together.
              </h2>
              <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-[#A1A1AA] sm:text-base">
                Open to software engineering opportunities, full-stack
                collaborations, and thoughtful conversations around technology
                and entrepreneurship.
              </p>
              <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
                <Button href="/contact" variant="primary" size="lg">
                  <span>Contact Me</span>
                  <ArrowRight className="h-4 w-4" />
                </Button>
                <Button
                  href={profileData.resumeUrl}
                  download
                  variant="secondary"
                  size="lg"
                >
                  <span>Download Resume</span>
                </Button>
              </div>
            </div>
          </RevealOnScroll>
        </Container>
      </SectionWrapper>
    </>
  );
}
