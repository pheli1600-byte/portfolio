/**
 * Central site configuration.
 *
 * This is the ONLY file you should need to edit to point the whole site
 * at your own GitHub account, contact details, and social links.
 * Every repo URL, API call, and "View on GitHub" button derives from
 * `github.username` below — nothing is hardcoded elsewhere.
 */

export const siteConfig = {
  name: "Heli Patel",
  role: "Data Science Student & Aspiring Software Engineer",
  tagline:
    "Building software that survives contact with real data, real users, and real edge cases.",
  location: "United States",
  email: "you@example.com",

  github: {
    username: "pheli1600-byte",
  },

  social: {
    github: "https://github.com/pheli1600-byte",
    linkedin: "https://linkedin.com/in/helipatel106",
    email: "mailto:p.heli1600@gmail.com",
  },

  resumeUrl: "/resume.pdf",

  seo: {
    siteUrl: "https://portfolio-lime-three-2j31vd32zm.vercel.app",
    defaultTitle: "Heli Patel — Aspiring Software Engineer & Data Scientist",
    defaultDescription:
      "Portfolio of Heli: production-grade software across data science, machine learning, distributed systems, and legal & financial technology.",
  },
} as const;

/** Build a canonical GitHub repo URL from just the repo name. */
export function repoUrl(repoName: string): string {
  return `https://github.com/${siteConfig.github.username}/${repoName}`;
}
