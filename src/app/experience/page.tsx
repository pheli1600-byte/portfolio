import type { Metadata } from "next";
import { SectionHeading } from "@/components/section-heading";
import { experience } from "@/data/experience";

export const metadata: Metadata = { title: "Experience" };

export default function ExperiencePage() {
  return (
    <div className="mx-auto max-w-3xl px-6 py-20">
      <SectionHeading
        docket="EXHIBIT C"
        title="Experience"
        description="Roles, in reverse chronological order."
      />
      <ol className="space-y-10 border-l border-white/10 pl-6">
        {experience.map((entry) => (
          <li key={`${entry.organization}-${entry.title}`} className="relative">
            <span className="absolute -left-[29px] top-1.5 h-2 w-2 rounded-full bg-signal" />
            <p className="docket text-xs text-slate-500">
              {entry.start} — {entry.end}
              {entry.location ? ` · ${entry.location}` : ""}
            </p>
            <h3 className="mt-1 font-display text-xl text-white">{entry.title}</h3>
            <p className="text-sm text-slate-400">{entry.organization}</p>
            <ul className="mt-3 list-disc space-y-1 pl-5 text-sm text-slate-300">
              {entry.bullets.map((b, i) => (
                <li key={i}>{b}</li>
              ))}
            </ul>
          </li>
        ))}
      </ol>
    </div>
  );
}
