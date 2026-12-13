import type { Metadata } from "next";
import { Target, Compass, Rocket, CheckCircle2 } from "lucide-react";
import { goalsData } from "@/data/goals";
import { Container, SectionWrapper } from "@/components/layout/Container";
import { Badge } from "@/components/ui/Primitives";
import { RevealOnScroll } from "@/components/animations/MotionPrimitives";

export const metadata: Metadata = {
  title: "Goals & Vision",
  description:
    "Short-term and long-term professional, entrepreneurial, and personal goals of Sanatan Rana.",
  alternates: { canonical: "/goals" },
};

const categories = [
  {
    key: "Professional" as const,
    title: "Professional",
    subtitle: "Engineering excellence and meaningful software delivery",
    icon: Compass,
  },
  {
    key: "Entrepreneurship" as const,
    title: "Entrepreneurship",
    subtitle: "Converting useful ideas into sustainable products and opportunities",
    icon: Rocket,
  },
  {
    key: "Personal" as const,
    title: "Personal",
    subtitle: "Communication, lifelong learning, and leadership",
    icon: Target,
  },
];

export default function GoalsPage() {
  return (
    <SectionWrapper surface="primary">
      <Container>
        <div className="max-w-3xl">
          <Badge variant="accent">
            <Target className="h-3.5 w-3.5" />
            <span>Roadmap &amp; Ambitions</span>
          </Badge>
          <h1 className="mt-4 text-4xl font-bold tracking-tight text-white sm:text-5xl">
            Dream Big. Build Your Future.
          </h1>
          <p className="mt-4 text-base leading-relaxed text-[#A1A1AA] sm:text-lg">
            Clear short-term focus and long-term direction across engineering,
            entrepreneurship, and personal discipline—grounded in consistent
            execution rather than vanity metrics.
          </p>
        </div>

        <div className="mt-12 space-y-12">
          {categories.map((cat) => {
            const Icon = cat.icon;
            const items = goalsData.filter((g) => g.category === cat.key);
            return (
              <section key={cat.key} aria-labelledby={`goal-${cat.key}`}>
                <div className="mb-6 flex items-center gap-3.5">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#8B5CF6]/40 bg-[#8B5CF6]/15 text-[#C4B5FD]">
                    <Icon className="h-5 w-5" />
                  </div>
                  <div>
                    <h2
                      id={`goal-${cat.key}`}
                      className="text-2xl font-bold text-white"
                    >
                      {cat.title}
                    </h2>
                    <p className="text-sm text-[#A1A1AA]">{cat.subtitle}</p>
                  </div>
                </div>

                <div className="grid gap-6 md:grid-cols-3">
                  {items.map((goal, idx) => (
                    <RevealOnScroll key={goal.id} delay={idx * 0.06}>
                      <article className="glass-surface glass-surface-hover flex h-full flex-col justify-between rounded-2xl p-6">
                        <div>
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <Badge
                              variant={
                                goal.horizon === "Short-Term" ? "accent" : "blue"
                              }
                            >
                              {goal.horizon}
                            </Badge>
                            {goal.targetWindow ? (
                              <span className="text-xs font-mono text-[#A1A1AA]">
                                {goal.targetWindow}
                              </span>
                            ) : null}
                          </div>

                          <h3 className="mt-4 text-lg font-bold text-white">
                            {goal.title}
                          </h3>
                          <p className="mt-2.5 text-sm leading-relaxed text-[#A1A1AA]">
                            {goal.description}
                          </p>
                        </div>

                        <ul className="mt-5 space-y-2 border-t border-white/[0.06] pt-4">
                          {goal.milestones.map((m) => (
                            <li
                              key={m}
                              className="flex items-start gap-2 text-xs text-zinc-300"
                            >
                              <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#8B5CF6]" />
                              <span>{m}</span>
                            </li>
                          ))}
                        </ul>
                      </article>
                    </RevealOnScroll>
                  ))}
                </div>
              </section>
            );
          })}
        </div>
      </Container>
    </SectionWrapper>
  );
}
