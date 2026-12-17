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
  role: "Data Science & Economics Student",
  tagline:
    "Building data tools for economics, antitrust, and markets.",
  location: "New Jersey",
  email: "p.heli1600@gmail.com",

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
    siteUrl: "https://portfolio-hail4.vercel.app",
    defaultTitle: "Heli Patel — Data Science & Economics",
    defaultDescription:
      "Portfolio of Heli Patel, a Data Science and Economics student at Rutgers: merger simulation, antitrust screening, forecasting, auctions, and macro models.",
  },
} as const;

/** Build a canonical GitHub repo URL from just the repo name. */
export function repoUrl(repoName: string): string {
  return `https://github.com/${siteConfig.github.username}/${repoName}`;
}
