import React from "react";
import { cn } from "@/lib/utils";

export function Badge({
  children,
  variant = "default",
  className,
}: {
  children: React.ReactNode;
  variant?: "default" | "accent" | "blue" | "subtle" | "warning";
  className?: string;
}) {
  const styles: Record<typeof variant, string> = {
    default:
      "border-white/10 bg-[#151529]/90 text-[#A1A1AA]",
    accent:
      "border-[#8B5CF6]/40 bg-[#8B5CF6]/15 text-[#C4B5FD]",
    blue:
      "border-[#3B82F6]/40 bg-[#3B82F6]/15 text-blue-300",
    subtle:
      "border-white/10 bg-white/[0.04] text-zinc-300",
    warning:
      "border-amber-400/30 bg-amber-400/10 text-amber-200",
  };

  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-medium tracking-wide",
        styles[variant],
        className
      )}
    >
      {children}
    </span>
  );
}

export function Card({
  children,
  className,
  interactive = false,
}: {
  children: React.ReactNode;
  className?: string;
  interactive?: boolean;
}) {
  return (
    <div
      className={cn(
        "glass-surface rounded-2xl p-6",
        interactive && "glass-surface-hover hover:-translate-y-1",
        className
      )}
    >
      {children}
    </div>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  action,
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  action?: React.ReactNode;
}) {
  return (
    <div
      className={cn(
        "mb-12 flex flex-col gap-4",
        align === "center"
          ? "items-center text-center"
          : "md:flex-row md:items-end md:justify-between"
      )}
    >
      <div className={cn(align === "center" ? "max-w-2xl" : "max-w-2xl")}>
        {eyebrow ? (
          <p className="mb-2.5 text-xs font-semibold uppercase tracking-[0.2em] text-[#C4B5FD]">
            {eyebrow}
          </p>
        ) : null}
        <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-[2.6rem] lg:leading-[1.12]">
          {title}
        </h2>
        {description ? (
          <p className="mt-3 text-base leading-relaxed text-[#A1A1AA] sm:text-lg">
            {description}
          </p>
        ) : null}
      </div>
      {action ? <div className="shrink-0">{action}</div> : null}
    </div>
  );
}
