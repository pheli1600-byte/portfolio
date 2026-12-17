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
        title="Projects"
        description="Each project comes with tests, documentation, and a plain-English write-up of the methods."
      />
      <ProjectFilterGrid projects={projects} repos={repos} />
    </div>
  );
}
