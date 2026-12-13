import React from "react";
import { cn } from "@/lib/utils";

export function Container({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={cn("mx-auto w-full max-w-7xl px-5 sm:px-6 lg:px-8", className)}>
      {children}
    </div>
  );
}

export function SectionWrapper({
  id,
  children,
  className,
  surface = "primary",
}: {
  id?: string;
  children: React.ReactNode;
  className?: string;
  surface?: "primary" | "secondary" | "transparent";
}) {
  const bg =
    surface === "secondary"
      ? "bg-[#101020]/70 border-y border-white/[0.06]"
      : surface === "primary"
        ? "bg-[#070711]"
        : "";

  return (
    <section
      id={id}
      className={cn("relative py-20 sm:py-24 lg:py-28", bg, className)}
    >
      {children}
    </section>
  );
}
