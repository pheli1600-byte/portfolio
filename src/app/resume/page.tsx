import type { Metadata } from "next";
import { Download } from "lucide-react";
import { SectionHeading } from "@/components/section-heading";
import { siteConfig } from "@/lib/config";

export const metadata: Metadata = { title: "Résumé" };

export default function ResumePage() {
  return (
    <div className="mx-auto max-w-4xl px-6 py-20">
      <div className="flex items-center justify-between">
        <SectionHeading docket="EXHIBIT B" title="Résumé" />
        <a
          href={siteConfig.resumeUrl}
          download
          className="mb-10 flex h-fit items-center gap-2 rounded-md bg-signal px-4 py-2 text-sm font-medium text-white hover:bg-signal-soft"
        >
          <Download size={14} /> Download PDF
        </a>
      </div>
      {/* Place your resume PDF at /public/resume.pdf — this embeds it directly. */}
      <div className="overflow-hidden rounded-lg border border-white/10">
        <iframe src={siteConfig.resumeUrl} className="h-[80vh] w-full" title="Résumé" />
      </div>
    </div>
  );
}
