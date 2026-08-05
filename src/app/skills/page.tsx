import type { Metadata } from "next";
import { SectionHeading } from "@/components/section-heading";
import { SkillsChart } from "@/components/skills-chart";
import { skillGroups } from "@/data/skills";

export const metadata: Metadata = { title: "Skills" };

export default function SkillsPage() {
  return (
    <div className="mx-auto max-w-6xl px-6 py-20">
      <SectionHeading
        docket="SCHEDULE B"
        title="Skills by domain"
        description="Self-assessed proficiency, grouped the way I actually use these tools together."
      />
      <div className="grid gap-8 md:grid-cols-2">
        {skillGroups.map((group) => (
          <div key={group.domain} className="rounded-lg border border-white/10 bg-ink-900/60 p-6">
            <h3 className="docket mb-4 text-xs uppercase tracking-wide text-slate-400">
              {group.domain}
            </h3>
            <SkillsChart skills={group.skills} />
          </div>
        ))}
      </div>
    </div>
  );
}
