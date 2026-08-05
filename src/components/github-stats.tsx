import { getProfile } from "@/lib/github";

export async function GithubStats() {
  const profile = await getProfile();

  const stats = [
    { label: "Public Repos", value: profile?.publicRepos ?? "—" },
    { label: "Followers", value: profile?.followers ?? "—" },
    { label: "Following", value: profile?.following ?? "—" },
  ];

  return (
    <div className="grid grid-cols-3 divide-x divide-white/10 rounded-lg border border-white/10 bg-ink-900/60">
      {stats.map((s) => (
        <div key={s.label} className="px-4 py-4 text-center">
          <p className="docket text-2xl text-white">{s.value}</p>
          <p className="mt-1 text-[11px] uppercase tracking-wide text-slate-500">
            {s.label}
          </p>
        </div>
      ))}
    </div>
  );
}
