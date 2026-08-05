import type { Metadata } from "next";
import { SectionHeading } from "@/components/section-heading";
import { ProjectFilterGrid } from "@/components/project-filter-grid";
import { projects } from "@/data/projects";
import { getRepos } from "@/lib/github";

export const metadata: Metadata = { title: "Projects" };

export default async function ProjectsPage() {
  const repos = await getRepos(projects.map((p) => p.repoName));

  return (
    <div className="mx-auto max-w-6xl px-6 py-20">
      <SectionHeading
        docket="THE DOCKET"
        title="Ten projects, one at a time"
        description="Each repository is built to a production standard — architecture docs, tests, CI, and deployment guides included — rather than rushed out all at once."
      />
      <ProjectFilterGrid projects={projects} repos={repos} />
    </div>
  );
}
