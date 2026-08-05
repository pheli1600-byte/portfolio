import { Star, GitFork, Circle } from "lucide-react";
import type { Project } from "@/data/projects";
import type { GithubRepoData } from "@/lib/github";
import { repoUrl } from "@/lib/config";

export function ProjectCard({
  project,
  repo,
  index,
}: {
  project: Project;
  repo: GithubRepoData | null;
  index: number;
}) {
  return (
    <article className="group relative overflow-hidden rounded-lg border border-white/10 bg-ink-900/60 p-6 transition hover:border-signal/40">
      <div className="mb-4 flex items-start justify-between">
        <p className="docket text-xs text-slate-500">
          DOCKET NO. {String(index + 1).padStart(2, "0")}
        </p>
        <span className="docket rounded border border-white/10 px-2 py-0.5 text-[10px] uppercase text-slate-400">
          {project.status}
        </span>
      </div>

      <h3 className="font-display text-xl text-white">{project.title}</h3>
      <p className="mt-2 text-sm text-slate-400">{project.oneLiner}</p>

      <div className="mt-4 flex flex-wrap gap-2">
        {project.category.map((c) => (
          <span
            key={c}
            className="docket rounded-full border border-signal/30 bg-signal/10 px-2 py-0.5 text-[10px] text-signal-soft"
          >
            {c}
          </span>
        ))}
      </div>

      <div className="mt-4 flex flex-wrap gap-x-4 gap-y-1 text-xs text-slate-500">
        {project.stack.map((s) => (
          <span key={s}>{s}</span>
        ))}
      </div>

      <div className="mt-6 flex items-center justify-between border-t border-white/5 pt-4 text-xs text-slate-500">
        <div className="flex items-center gap-4">
          {repo ? (
            <>
              <span className="flex items-center gap-1">
                <Circle size={10} className="fill-signal text-signal" />
                {repo.language ?? "—"}
              </span>
              <span className="flex items-center gap-1">
                <Star size={12} /> {repo.stars}
              </span>
              <span className="flex items-center gap-1">
                <GitFork size={12} /> {repo.forks}
              </span>
            </>
          ) : (
            <span className="italic text-slate-600">repository not yet published</span>
          )}
        </div>
        <a
          href={repoUrl(project.repoName)}
          className="docket text-signal-soft hover:text-white"
        >
          View repo →
        </a>
      </div>
    </article>
  );
}
