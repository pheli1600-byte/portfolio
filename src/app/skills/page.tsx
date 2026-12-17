import type { Metadata } from "next";
import { SectionHeading } from "@/components/section-heading";
import { skillGroups } from "@/data/skills";

export const metadata: Metadata = { title: "Skills" };

export default function SkillsPage() {
  return (
    <div className="mx-auto max-w-6xl px-6 py-20">
      <SectionHeading
        docket="SCHEDULE B"
        title="Skills"
        description="Tools and methods I've used in my coursework and projects."
      />
      <div className="grid gap-8 md:grid-cols-2">
        {skillGroups.map((group) => (
          <div key={group.domain} className="rounded-lg border border-white/10 bg-ink-900/60 p-6">
            <h3 className="docket mb-4 text-xs uppercase tracking-wide text-slate-400">
              {group.domain}
            </h3>
            <ul className="flex flex-wrap gap-2">
              {group.skills.map((s) => (
                <li
                  key={s}
                  className="rounded-full border border-white/10 px-3 py-1 text-sm text-slate-300"
                >
                  {s}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}
