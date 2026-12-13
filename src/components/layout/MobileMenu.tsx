"use client";

import React, { useEffect } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { X, ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";

export interface NavItem {
  label: string;
  href: string;
}

export function MobileMenu({
  open,
  onClose,
  items,
  pathname,
}: {
  open: boolean;
  onClose: () => void;
  items: NavItem[];
  pathname: string;
}) {
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (!open) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open ? (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: prefersReducedMotion ? 0 : 0.2 }}
          className="fixed inset-0 z-50 lg:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile Navigation"
        >
          <div
            className="absolute inset-0 bg-[#070711]/80 backdrop-blur-md"
            onClick={onClose}
          />
          <motion.nav
            initial={prefersReducedMotion ? false : { x: "100%" }}
            animate={{ x: 0 }}
            exit={prefersReducedMotion ? undefined : { x: "100%" }}
            transition={{ type: "spring", damping: 28, stiffness: 280 }}
            className="glass-surface absolute right-0 top-0 flex h-full w-[min(86vw,340px)] flex-col justify-between border-l border-white/10 bg-[#0D0D1C]/95 p-6"
          >
            <div>
              <div className="mb-8 flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-[#8B5CF6] to-[#3B82F6] text-xs font-bold text-white shadow-md shadow-[#8B5CF6]/30">
                    SR
                  </span>
                  <span className="text-sm font-semibold text-white">
                    Sanatan Rana
                  </span>
                </div>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close navigation menu"
                  className="rounded-lg border border-white/10 p-2 text-[#A1A1AA] transition hover:border-white/25 hover:text-white"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <ul className="space-y-1.5">
                {items.map((item) => {
                  const active =
                    item.href === "/"
                      ? pathname === "/"
                      : pathname.startsWith(item.href);

                  return (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        onClick={onClose}
                        className={cn(
                          "flex items-center justify-between rounded-xl px-4 py-3 text-sm font-medium transition",
                          active
                            ? "bg-[#8B5CF6]/15 text-white border border-[#8B5CF6]/35"
                            : "text-[#A1A1AA] hover:bg-white/[0.05] hover:text-white"
                        )}
                      >
                        <span>{item.label}</span>
                        {active ? (
                          <span className="h-1.5 w-1.5 rounded-full bg-[#8B5CF6]" />
                        ) : null}
                      </Link>
                    </li>
                  );
                })}
              </ul>

              <div className="mt-6 border-t border-white/10 pt-5">
                <p className="mb-2 px-2 text-[11px] font-semibold uppercase tracking-widest text-[#A1A1AA]">
                  More Sections
                </p>
                <div className="grid grid-cols-2 gap-2">
                  {[
                    { label: "Education", href: "/education" },
                    { label: "Skills", href: "/skills" },
                    { label: "Goals", href: "/goals" },
                    { label: "Achievements", href: "/achievements" },
                  ].map((sub) => (
                    <Link
                      key={sub.href}
                      href={sub.href}
                      onClick={onClose}
                      className="rounded-lg border border-white/10 bg-white/[0.03] px-3 py-2 text-xs text-[#A1A1AA] transition hover:border-[#8B5CF6]/40 hover:text-white"
                    >
                      {sub.label}
                    </Link>
                  ))}
                </div>
              </div>
            </div>

            <Link
              href="/contact"
              onClick={onClose}
              className="flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#8B5CF6] to-[#3B82F6] px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-[#8B5CF6]/25"
            >
              <span>Let&apos;s Talk</span>
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </motion.nav>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
