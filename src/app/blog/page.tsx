import type { Metadata } from "next";
import { SectionHeading } from "@/components/section-heading";

export const metadata: Metadata = { title: "Blog" };

export default function BlogPage() {
  return (
    <div className="mx-auto max-w-2xl px-6 py-20">
      <SectionHeading
        docket="EXHIBIT F"
        title="Blog"
        description="Not live yet. This page is wired up and ready — drop Markdown files into /content/posts and render them with gray-matter + react-markdown (both already installed) when you're ready to write."
      />
      <p className="text-sm text-slate-500">
        No posts published yet. Check back soon.
      </p>
    </div>
  );
}
