"use client";

import { useMemo, useState } from "react";
import { ProjectCard } from "./project-card";
import type { Project, ProjectCategory } from "@/data/projects";
import type { GithubRepoData } from "@/lib/github";
import { cn } from "@/lib/utils";

const categories: ProjectCategory[] = [
  "Legal Tech",
  "Finance",
  "Economics",
  "AI/ML",
  "Data Systems",
];

export function ProjectFilterGrid({
  projects,
  repos,
}: {
  projects: Project[];
  repos: Record<string, GithubRepoData | null>;
}) {
  const [query, setQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState<ProjectCategory | "All">("All");

  const filtered = useMemo(() => {
    return projects.filter((p) => {
      const matchesCategory = activeCategory === "All" || p.category.includes(activeCategory);
      const matchesQuery =
        query.trim() === "" ||
        p.title.toLowerCase().includes(query.toLowerCase()) ||
        p.oneLiner.toLowerCase().includes(query.toLowerCase()) ||
        p.stack.some((s) => s.toLowerCase().includes(query.toLowerCase()));
      return matchesCategory && matchesQuery;
    });
  }, [projects, query, activeCategory]);

  return (
    <div>
      <div className="mb-8 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <input
          type="text"
          placeholder="Search projects or stack..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          className="w-full max-w-xs rounded-md border border-white/10 bg-ink-900/60 px-3 py-2 text-sm text-slate-200 placeholder:text-slate-600 focus:border-signal/50"
        />
        <div className="flex flex-wrap gap-2">
          {(["All", ...categories] as const).map((c) => (
            <button
              key={c}
              onClick={() => setActiveCategory(c)}
              className={cn(
                "docket rounded-full border px-3 py-1 text-[11px] uppercase tracking-wide transition",
                activeCategory === c
                  ? "border-signal bg-signal/10 text-white"
                  : "border-white/10 text-slate-500 hover:border-white/30"
              )}
            >
              {c}
            </button>
          ))}
        </div>
      </div>

      {filtered.length === 0 ? (
        <p className="text-sm text-slate-500">No projects match that search.</p>
      ) : (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((p, i) => (
            <ProjectCard key={p.repoName} project={p} repo={repos[p.repoName]} index={i} />
          ))}
        </div>
      )}
    </div>
  );
}
