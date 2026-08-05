import Link from "next/link";
import { ArrowUpRight, Download, Github, Linkedin, Mail } from "lucide-react";
import { Hero } from "@/components/hero";
import { ProjectCard } from "@/components/project-card";
import { GithubStats } from "@/components/github-stats";
import { SectionHeading } from "@/components/section-heading";
import { projects } from "@/data/projects";
import { getRepos } from "@/lib/github";
import { siteConfig } from "@/lib/config";

export default async function HomePage() {
  const featured = projects.slice(0, 3);
  const repos = await getRepos(featured.map((p) => p.repoName));

  return (
    <>
      <Hero />

      <section className="mx-auto max-w-6xl px-6 py-10">
        <div className="flex flex-wrap gap-3">
          <Link
            href={siteConfig.resumeUrl}
            className="flex items-center gap-2 rounded-md bg-signal px-4 py-2 text-sm font-medium text-white transition hover:bg-signal-soft"
          >
            <Download size={14} /> Résumé
          </Link>
          <a
            href={siteConfig.social.github}
            className="flex items-center gap-2 rounded-md border border-white/15 px-4 py-2 text-sm text-slate-200 transition hover:border-signal/50"
          >
            <Github size={14} /> GitHub
          </a>
          <a
            href={siteConfig.social.linkedin}
            className="flex items-center gap-2 rounded-md border border-white/15 px-4 py-2 text-sm text-slate-200 transition hover:border-signal/50"
          >
            <Linkedin size={14} /> LinkedIn
          </a>
          <a
            href={siteConfig.social.email}
            className="flex items-center gap-2 rounded-md border border-white/15 px-4 py-2 text-sm text-slate-200 transition hover:border-signal/50"
          >
            <Mail size={14} /> Email
          </a>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-6">
        <GithubStats />
      </section>

      <section className="mx-auto max-w-6xl px-6 py-16">
        <SectionHeading
          docket="EXHIBIT A"
          title="Selected work"
          description="Ten projects spanning legal technology, financial systems, economics, and applied ML. Built one at a time, each to production standard."
        />
        <div className="grid gap-6 md:grid-cols-3">
          {featured.map((p, i) => (
            <ProjectCard key={p.repoName} project={p} repo={repos[p.repoName]} index={i} />
          ))}
        </div>
        <div className="mt-8">
          <Link
            href="/projects"
            className="docket inline-flex items-center gap-1 text-sm text-signal-soft hover:text-white"
          >
            View all ten projects <ArrowUpRight size={14} />
          </Link>
        </div>
      </section>
    </>
  );
}
