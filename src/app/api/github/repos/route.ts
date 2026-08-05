import { NextResponse } from "next/server";
import { getRepos } from "@/lib/github";
import { projects } from "@/data/projects";

export const revalidate = 3600;

export async function GET() {
  const repos = await getRepos(projects.map((p) => p.repoName));
  return NextResponse.json(repos);
}
