import React from "react";
import Link from "next/link";
import { profileData } from "@/data/profile";
import { socialLinks } from "@/data/social-links";
import { SocialIcon } from "@/components/ui/SocialIcon";
import { isSafeExternalUrl } from "@/lib/utils";
import { ArrowUpRight } from "lucide-react";

const primaryLinks = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Journey", href: "/journey" },
  { label: "Education", href: "/education" },
  { label: "Skills", href: "/skills" },
  { label: "Projects", href: "/projects" },
];

const exploreLinks = [
  { label: "Business & Ventures", href: "/business" },
  { label: "Goals & Vision", href: "/goals" },
  { label: "Photo Gallery", href: "/gallery" },
  { label: "Achievements", href: "/achievements" },
  { label: "Blog", href: "/blog" },
  { label: "Contact", href: "/contact" },
];

export function Footer() {
  const configuredSocials = socialLinks.filter(
    (s) => s.configured && isSafeExternalUrl(s.url)
  );

  return (
    <footer className="relative border-t border-white/[0.08] bg-[#070711]">
      <div className="mx-auto max-w-7xl px-5 py-14 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Link href="/" className="inline-flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-[#8B5CF6] to-[#3B82F6] text-sm font-bold text-white shadow-lg shadow-[#8B5CF6]/25">
                {profileData.initials}
              </span>
              <div>
                <p className="text-base font-semibold text-white">
                  {profileData.name}
                </p>
                <p className="text-xs text-[#C4B5FD]">{profileData.tagline}</p>
              </div>
            </Link>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-[#A1A1AA]">
              {profileData.brandStatement} — A unified digital identity for
              software engineering, entrepreneurial exploration, and continuous
              learning.
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-2.5">
              {configuredSocials.map((item) => (
                <a
                  key={item.platform}
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${item.platform} (${item.handle})`}
                  className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-[#151529] px-3.5 py-2 text-xs font-medium text-zinc-200 transition hover:border-[#8B5CF6]/50 hover:text-white"
                >
                  <SocialIcon platform={item.platform} className="h-4 w-4" />
                  <span>{item.platform}</span>
                  <ArrowUpRight className="h-3.5 w-3.5 text-[#C4B5FD]" />
                </a>
              ))}
              <Link
                href="/contact"
                className="inline-flex items-center gap-1.5 rounded-full border border-[#8B5CF6]/35 bg-[#8B5CF6]/10 px-3.5 py-2 text-xs font-medium text-[#C4B5FD] transition hover:bg-[#8B5CF6]/20 hover:text-white"
              >
                All Socials &amp; Contact
              </Link>
            </div>
          </div>

          <div className="lg:col-span-3">
            <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-[#C4B5FD]">
              Core Pages
            </h3>
            <ul className="mt-4 space-y-2.5">
              {primaryLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-[#A1A1AA] transition hover:text-white"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-2">
            <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-[#C4B5FD]">
              Explore
            </h3>
            <ul className="mt-4 space-y-2.5">
              {exploreLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-[#A1A1AA] transition hover:text-white"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-2">
            <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-[#C4B5FD]">
              Legal &amp; Resume
            </h3>
            <ul className="mt-4 space-y-2.5">
              <li>
                <a
                  href={profileData.resumeUrl}
                  download
                  className="text-sm text-[#A1A1AA] transition hover:text-white"
                >
                  Download Resume
                </a>
              </li>
              <li>
                <Link
                  href="/privacy"
                  className="text-sm text-[#A1A1AA] transition hover:text-white"
                >
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link
                  href="/terms"
                  className="text-sm text-[#A1A1AA] transition hover:text-white"
                >
                  Terms &amp; Conditions
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-white/[0.06] pt-6 text-xs text-[#A1A1AA] sm:flex-row sm:items-center">
          <p>
            &copy; {new Date().getFullYear()} {profileData.name}. All rights
            reserved.
          </p>
          <p>Built with Next.js, TypeScript, Tailwind CSS &amp; Motion.</p>
        </div>
      </div>
    </footer>
  );
}
