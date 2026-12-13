"use client";

import React, { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import { Search, ArrowRight, Copy, Check, X } from "lucide-react";
import { projectsData } from "@/data/projects";
import { profileData } from "@/data/profile";
import { Navbar } from "@/components/layout/Navbar";

interface CommandItem {
  label: string;
  hint: string;
  href?: string;
  action?: () => void;
}

export function SiteHeaderWithPalette() {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen((prev) => !prev);
      } else if (e.key === "Escape") {
        setOpen(false);
      }
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, []);

  const items: CommandItem[] = useMemo(() => {
    const pages: CommandItem[] = [
      { label: "Home", hint: "Main overview", href: "/" },
      { label: "About Me", hint: "Story & philosophy", href: "/about" },
      { label: "My Journey", hint: "2019–2026 timeline", href: "/journey" },
      { label: "Education", hint: "B.Tech CSE, Class XII & X", href: "/education" },
      { label: "Skills", hint: "Tech stack & capabilities", href: "/skills" },
      { label: "Projects", hint: "Portfolio showcase", href: "/projects" },
      { label: "Business & Ventures", hint: "Entrepreneurial ideas", href: "/business" },
      { label: "Goals & Vision", hint: "Short & long-term roadmap", href: "/goals" },
      { label: "Photo Gallery", hint: "Life beyond work", href: "/gallery" },
      { label: "Achievements", hint: "Certificates & milestones", href: "/achievements" },
      { label: "Blog", hint: "Articles & notes", href: "/blog" },
      { label: "Contact", hint: "Send a message", href: "/contact" },
    ];

    const projectItems: CommandItem[] = projectsData.map((p) => ({
      label: p.name,
      hint: `Project • ${p.shortTagline}`,
      href: `/projects/${p.slug}`,
    }));

    return [...pages, ...projectItems];
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items.slice(0, 10);
    return items.filter(
      (i) =>
        i.label.toLowerCase().includes(q) || i.hint.toLowerCase().includes(q)
    );
  }, [items, query]);

  function handleSelect(item: CommandItem) {
    setOpen(false);
    setQuery("");
    if (item.href) router.push(item.href);
    if (item.action) item.action();
  }

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(profileData.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // Clipboard blocked in restricted context
    }
  }

  return (
    <>
      <Navbar onOpenCommandPalette={() => setOpen(true)} />

      <AnimatePresence>
        {open ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-start justify-center bg-[#070711]/75 px-4 pt-24 backdrop-blur-md"
            role="dialog"
            aria-modal="true"
            aria-label="Quick navigation"
            onClick={() => setOpen(false)}
          >
            <motion.div
              initial={{ opacity: 0, y: -12, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -10, scale: 0.98 }}
              transition={{ duration: 0.18 }}
              onClick={(e) => e.stopPropagation()}
              className="glass-surface w-full max-w-xl overflow-hidden rounded-2xl border border-[#8B5CF6]/35 shadow-2xl"
            >
              <div className="flex items-center gap-3 border-b border-white/10 px-4 py-3.5">
                <Search className="h-4 w-4 text-[#C4B5FD]" />
                <input
                  autoFocus
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Jump to a page or project (e.g. LearnGen, Education, Blog)..."
                  className="w-full bg-transparent text-sm text-white placeholder-[#A1A1AA] focus:outline-none"
                />
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  aria-label="Close search"
                  className="rounded-lg p-1 text-[#A1A1AA] hover:bg-white/10 hover:text-white"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="max-h-80 overflow-y-auto p-2">
                {filtered.length === 0 ? (
                  <p className="px-4 py-8 text-center text-sm text-[#A1A1AA]">
                    No matching routes or projects found.
                  </p>
                ) : (
                  filtered.map((item) => (
                    <button
                      key={`${item.label}-${item.hint}`}
                      type="button"
                      onClick={() => handleSelect(item)}
                      className="flex w-full items-center justify-between rounded-xl px-3.5 py-2.5 text-left transition hover:bg-[#8B5CF6]/15"
                    >
                      <div>
                        <p className="text-sm font-medium text-white">
                          {item.label}
                        </p>
                        <p className="text-xs text-[#A1A1AA]">{item.hint}</p>
                      </div>
                      <ArrowRight className="h-4 w-4 text-[#C4B5FD]" />
                    </button>
                  ))
                )}
              </div>

              <div className="flex items-center justify-between border-t border-white/10 bg-[#0D0D1C]/80 px-4 py-2.5 text-xs text-[#A1A1AA]">
                <span>Press Esc to close</span>
                <button
                  type="button"
                  onClick={copyEmail}
                  className="inline-flex items-center gap-1.5 text-[#C4B5FD] hover:text-white"
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5" />
                      Copied {profileData.email}
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      Copy {profileData.email}
                    </>
                  )}
                </button>
              </div>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
