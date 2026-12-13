"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, Search } from "lucide-react";
import { motion } from "motion/react";
import { cn } from "@/lib/utils";
import { MobileMenu, NavItem } from "@/components/layout/MobileMenu";

export const primaryNavItems: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Journey", href: "/journey" },
  { label: "Projects", href: "/projects" },
  { label: "Business", href: "/business" },
  { label: "Gallery", href: "/gallery" },
  { label: "Blog", href: "/blog" },
  { label: "Contact", href: "/contact" },
];

export function Navbar({
  onOpenCommandPalette,
}: {
  onOpenCommandPalette?: () => void;
}) {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-40 transition-all duration-300",
          scrolled
            ? "border-b border-white/[0.08] bg-[#070711]/80 backdrop-blur-xl py-3 shadow-[0_8px_30px_rgba(0,0,0,0.35)]"
            : "bg-transparent py-4 sm:py-5"
        )}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 sm:px-6 lg:px-8">
          <Link
            href="/"
            className="group flex items-center gap-3 rounded-full focus-visible:outline-none"
            aria-label="Sanatan Rana Home"
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-[#8B5CF6] to-[#3B82F6] text-xs font-bold tracking-wider text-white shadow-lg shadow-[#8B5CF6]/25 transition-transform duration-200 group-hover:scale-105">
              SR
            </span>
            <span className="text-sm font-semibold tracking-tight text-white sm:text-base">
              Sanatan Rana
            </span>
          </Link>

          <nav
            aria-label="Primary Navigation"
            className="hidden items-center gap-1 rounded-full border border-white/[0.08] bg-[#101020]/70 px-2 py-1.5 backdrop-blur-md lg:flex"
          >
            {primaryNavItems.map((item) => {
              const active =
                item.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(item.href);

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    "relative rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors xl:text-sm",
                    active ? "text-white" : "text-[#A1A1AA] hover:text-white"
                  )}
                >
                  {active ? (
                    <motion.span
                      layoutId="navbar-active-pill"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                      className="absolute inset-0 -z-10 rounded-full border border-[#8B5CF6]/40 bg-[#8B5CF6]/20"
                    />
                  ) : null}
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-2.5">
            {onOpenCommandPalette ? (
              <button
                type="button"
                onClick={onOpenCommandPalette}
                aria-label="Open quick navigation (Ctrl+K)"
                className="hidden items-center gap-2 rounded-full border border-white/10 bg-[#151529]/80 px-3 py-1.5 text-xs text-[#A1A1AA] transition hover:border-[#8B5CF6]/40 hover:text-white sm:inline-flex"
              >
                <Search className="h-3.5 w-3.5" />
                <span className="hidden xl:inline">Search</span>
                <kbd className="rounded bg-white/10 px-1.5 py-0.5 font-mono text-[10px] text-zinc-300">
                  Ctrl K
                </kbd>
              </button>
            ) : null}

            <Link
              href="/contact"
              className="hidden rounded-full bg-gradient-to-r from-[#8B5CF6] to-[#3B82F6] px-4 py-2 text-xs font-semibold text-white shadow-md shadow-[#8B5CF6]/25 transition hover:brightness-110 sm:inline-flex sm:text-sm"
            >
              Let&apos;s Talk
            </Link>

            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={mobileOpen}
              className="inline-flex items-center justify-center rounded-xl border border-white/10 bg-[#151529]/80 p-2 text-white transition hover:border-[#8B5CF6]/45 lg:hidden"
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </div>
      </header>

      <MobileMenu
        open={mobileOpen}
        onClose={() => setMobileOpen(false)}
        items={primaryNavItems}
        pathname={pathname}
      />
    </>
  );
}
