"use client";

import React from "react";
import { motion, useReducedMotion } from "motion/react";
import { ArrowRight, Download, MessageSquare, Clock } from "lucide-react";
import { profileData } from "@/data/profile";
import { socialLinks } from "@/data/social-links";
import { Container } from "@/components/layout/Container";
import { Button } from "@/components/ui/Button";
import { SocialIcon } from "@/components/ui/SocialIcon";
import { ProfileImage } from "@/components/media/ProfileImage";
import { MagneticButton } from "@/components/animations/MotionPrimitives";
import { isSafeExternalUrl } from "@/lib/utils";

export function HeroSection() {
  const prefersReducedMotion = useReducedMotion();

  const fadeUp = (delay: number) =>
    prefersReducedMotion
      ? {}
      : {
          initial: { opacity: 0, y: 20 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.55, delay, ease: [0.22, 1, 0.36, 1] as const },
        };

  return (
    <section className="relative overflow-hidden pb-20 pt-8 sm:pb-28 sm:pt-14 lg:pb-32 lg:pt-16">
      {/* Ambient lighting & subtle editorial grid */}
      <div
        aria-hidden="true"
        className="bg-editorial-grid pointer-events-none absolute inset-0 -z-20 opacity-70"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-32 top-0 -z-10 h-[440px] w-[440px] rounded-full bg-[#8B5CF6]/20 blur-[130px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 top-24 -z-10 h-[420px] w-[420px] rounded-full bg-[#3B82F6]/18 blur-[130px]"
      />

      <Container>
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-7">
            <motion.p
              {...fadeUp(0)}
              className="inline-flex items-center gap-2 rounded-full border border-[#8B5CF6]/35 bg-[#8B5CF6]/10 px-4 py-1.5 text-xs font-medium tracking-wide text-[#C4B5FD] sm:text-sm"
            >
              <span className="h-2 w-2 rounded-full bg-[#8B5CF6]" />
              <span>{profileData.heroGreeting}</span>
            </motion.p>

            <motion.h1
              {...fadeUp(0.08)}
              className="mt-5 text-4xl font-bold tracking-tight text-white sm:text-6xl lg:text-[4.25rem] lg:leading-[1.04]"
            >
              {profileData.name}
            </motion.h1>

            <motion.p
              {...fadeUp(0.16)}
              className="text-gradient-accent mt-4 text-lg font-semibold tracking-tight sm:text-2xl lg:text-[1.65rem]"
            >
              {profileData.brandStatement}
            </motion.p>

            <motion.p
              {...fadeUp(0.22)}
              className="mt-5 max-w-2xl text-base leading-relaxed text-[#A1A1AA] sm:text-lg"
            >
              {profileData.shortIntro}
            </motion.p>

            <motion.div
              {...fadeUp(0.28)}
              className="mt-8 flex flex-wrap items-center gap-3.5"
            >
              <MagneticButton>
                <Button href="/projects" variant="primary" size="lg">
                  <span>Explore My Work</span>
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Button>
              </MagneticButton>

              <Button href="/contact" variant="secondary" size="lg">
                <MessageSquare className="h-4 w-4 text-[#C4B5FD]" />
                <span>Let&apos;s Connect</span>
              </Button>

              <Button
                href={profileData.resumeUrl}
                download
                variant="ghost"
                size="lg"
              >
                <Download className="h-4 w-4 text-[#C4B5FD]" />
                <span>Download Resume</span>
              </Button>
            </motion.div>

            {/* Social icons row */}
            <motion.div
              {...fadeUp(0.34)}
              className="mt-9 flex flex-wrap items-center gap-3"
            >
              <span className="mr-1 text-xs font-medium uppercase tracking-widest text-[#A1A1AA]">
                Connect
              </span>
              {socialLinks.map((item) => {
                const isActive = item.configured && isSafeExternalUrl(item.url);
                if (isActive) {
                  return (
                    <a
                      key={item.platform}
                      href={item.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${item.platform} (${item.handle})`}
                      title={`${item.platform}: ${item.handle}`}
                      className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-[#151529] text-white transition hover:-translate-y-0.5 hover:border-[#8B5CF6] hover:text-[#C4B5FD]"
                    >
                      <SocialIcon platform={item.platform} className="h-4 w-4" />
                    </a>
                  );
                }

                return (
                  <span
                    key={item.platform}
                    title={`${item.platform} link pending configuration`}
                    aria-label={`${item.platform} link pending`}
                    className="relative flex h-10 w-10 items-center justify-center rounded-full border border-white/[0.07] bg-[#101020]/60 text-[#A1A1AA]/60"
                  >
                    <SocialIcon platform={item.platform} className="h-4 w-4" />
                    <Clock
                      className="absolute -bottom-0.5 -right-0.5 h-3 w-3 rounded-full bg-[#070711] text-[#A1A1AA]"
                      aria-hidden="true"
                    />
                  </span>
                );
              })}
            </motion.div>
          </div>

          <motion.div
            {...fadeUp(0.18)}
            className="lg:col-span-5"
          >
            <ProfileImage />
          </motion.div>
        </div>
      </Container>
    </section>
  );
}
