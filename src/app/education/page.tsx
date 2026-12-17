import type { Metadata } from "next";
import { SectionHeading } from "@/components/section-heading";
import { education } from "@/data/experience";

export const metadata: Metadata = { title: "Education" };

export default function EducationPage() {
  return (
    <div className="mx-auto max-w-3xl px-6 py-20">
      <SectionHeading docket="EXHIBIT D" title="Education" />
      <div className="space-y-8">
        {education.map((entry) => (
          <div
            key={entry.institution}
            className="rounded-lg border border-white/10 bg-ink-900/60 p-6"
          >
            <p className="docket text-xs text-slate-500">
              {entry.start ? `${entry.start} — ${entry.end}` : entry.end}
            </p>
            <h3 className="mt-1 font-display text-xl text-white">{entry.institution}</h3>
            <p className="text-sm text-slate-400">{entry.degree}</p>
            <ul className="mt-3 list-disc space-y-1 pl-5 text-sm text-slate-300">
              {entry.details.map((d, i) => (
                <li key={i}>{d}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}
