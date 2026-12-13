import Link from "next/link";
import { ArrowLeft, Compass } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { Button } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <Container className="flex min-h-[72vh] flex-col items-center justify-center py-24 text-center">
      <div className="glass-surface max-w-lg rounded-3xl p-8 sm:p-12">
        <div className="mx-auto mb-6 flex h-14 w-14 items-center justify-center rounded-2xl border border-[#8B5CF6]/40 bg-[#8B5CF6]/15 text-[#C4B5FD]">
          <Compass className="h-7 w-7" />
        </div>
        <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#C4B5FD]">
          Error 404
        </p>
        <h1 className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">
          Page Not Found
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-[#A1A1AA] sm:text-base">
          The page you are looking for does not exist or may have moved.
          Explore my projects, journey, or get in touch directly.
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <Button href="/" variant="primary">
            <ArrowLeft className="h-4 w-4" />
            <span>Back to Home</span>
          </Button>
          <Link
            href="/projects"
            className="rounded-full border border-white/15 px-5 py-2.5 text-sm font-medium text-zinc-200 transition hover:border-[#8B5CF6]/50 hover:text-white"
          >
            View Projects
          </Link>
        </div>
      </div>
    </Container>
  );
}
