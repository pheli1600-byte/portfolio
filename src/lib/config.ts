/**
 * Central site configuration.
 *
 * This is the ONLY file you should need to edit to point the whole site
 * at your own GitHub account, contact details, and social links.
 * Every repo URL, API call, and "View on GitHub" button derives from
 * `github.username` below — nothing is hardcoded elsewhere.
 */

export const siteConfig = {
  name: "Your Name",
  role: "Data Science Student & Software Engineer",
  tagline:
    "Building software that survives contact with real data, real users, and real edge cases.",
  location: "United States",
  email: "you@example.com",

  github: {
    username: "your-github-username",
  },

  social: {
    github: "https://github.com/your-github-username",
    linkedin: "https://linkedin.com/in/your-linkedin",
    email: "mailto:you@example.com",
  },

  resumeUrl: "/resume.pdf",

  seo: {
    siteUrl: "https://yourdomain.com",
    defaultTitle: "Your Name — Software Engineer & Data Scientist",
    defaultDescription:
      "Portfolio of Your Name: production-grade software across data science, machine learning, distributed systems, and legal & financial technology.",
  },
} as const;

/** Build a canonical GitHub repo URL from just the repo name. */
export function repoUrl(repoName: string): string {
  return `https://github.com/${siteConfig.github.username}/${repoName}`;
}
