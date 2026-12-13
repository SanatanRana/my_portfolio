import React from "react";
import { Code2, Layout, Server, Wrench, Cpu, Briefcase } from "lucide-react";
import { SkillCategory } from "@/types";

function CategoryIcon({ name }: { name: SkillCategory["iconName"] }) {
  const cls = "h-5 w-5 text-[#C4B5FD]";
  switch (name) {
    case "Code2":
      return <Code2 className={cls} />;
    case "Layout":
      return <Layout className={cls} />;
    case "Server":
      return <Server className={cls} />;
    case "Wrench":
      return <Wrench className={cls} />;
    case "Cpu":
      return <Cpu className={cls} />;
    case "Briefcase":
      return <Briefcase className={cls} />;
  }
}

export function SkillCard({ category }: { category: SkillCategory }) {
  return (
    <div className="glass-surface glass-surface-hover flex h-full flex-col justify-between rounded-2xl p-6">
      <div>
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#8B5CF6]/35 bg-[#8B5CF6]/15">
            <CategoryIcon name={category.iconName} />
          </div>
          <h3 className="text-lg font-semibold text-white">{category.title}</h3>
        </div>
        <p className="mt-3 text-sm leading-relaxed text-[#A1A1AA]">
          {category.description}
        </p>
      </div>

      <div className="mt-5 flex flex-wrap gap-2">
        {category.skills.map((skill) => (
          <span
            key={skill}
            className="rounded-xl border border-white/10 bg-[#101020]/90 px-3 py-1.5 text-xs font-medium text-zinc-200 transition hover:border-[#8B5CF6]/45 hover:text-white"
          >
            {skill}
          </span>
        ))}
      </div>
    </div>
  );
}
