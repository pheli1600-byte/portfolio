import type { Metadata } from "next";
import { SectionHeading } from "@/components/section-heading";

export const metadata: Metadata = { title: "About" };

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-3xl px-6 py-20">
      <SectionHeading docket="PREAMBLE" title="About" />
      <div className="space-y-4 text-slate-300">
        <p>
          {/* Replace this with your real bio. Keep it specific: what you build,
              why, and what you're headed toward. Avoid generic "passionate about
              technology" language — say what you actually did and learned. */}
          I'm a second-year Data Science student with a Quantitative Economics
          minor, building software at the intersection of data systems, finance,
          and law. Long-term, I'm working toward practicing law in technology,
          antitrust, and financial regulation — which is why several of the
          projects here are legal-tech and market-analysis tools rather than
          generic ML demos.
        </p>
        <p>
          Replace this paragraph with 2-3 sentences about how you actually work —
          the kind of problems you gravitate toward, and one specific thing
          you've learned building the projects in this portfolio.
        </p>
      </div>
    </div>
  );
}
