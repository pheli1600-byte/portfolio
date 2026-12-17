import type { Metadata } from "next";
import { SectionHeading } from "@/components/section-heading";

export const metadata: Metadata = { title: "About" };

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-3xl px-6 py-20">
      <SectionHeading docket="PREAMBLE" title="About" />
      <div className="space-y-4 text-slate-300">
        <p>
          I'm a Data Science and Economics student at Rutgers University–New Brunswick. I build
          tools that apply data and economic models to real questions about markets: how a merger
          changes prices, how an auction should be designed, how the economy responds to shocks.
          Long-term, I'm working toward practicing law in antitrust, technology, and financial
          regulation, which is why most of the projects here are economics and market-analysis
          tools rather than generic ML demos.
        </p>
        <p>
          I enjoy building projects that combine programming with real-world applications 
          instead of creating models for the sake of using machine learning. Working on these 
          projects has taught me that writing clean, maintainable code and designing intuitive user experiences 
          are just as important as making something technically impressive. I'm always looking for opportunities 
          to learn new technologies while building software that's practical, thoughtful, and useful.
        </p>
      </div>
    </div>
  );
}
