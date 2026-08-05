# Portfolio

A Next.js 14 (App Router) + TypeScript + Tailwind portfolio site, wired to
dynamically pull live repo stats from the GitHub API. Design direction:
a dark, docket-style "case file" aesthetic (docket numbers, exhibit labels,
monospace data) that ties together the legal-tech, finance, and data-systems
projects rather than defaulting to a generic template.

## 1. Setup

```bash
npm install
cp .env.example .env.local   # optional but recommended — see below
npm run dev
```

Open http://localhost:3000.

## 2. Point it at your GitHub account (one file)

Edit **`src/lib/config.ts`**:

```ts
github: { username: "your-github-username" },
```

Every repo link, the GitHub stats widget, and every project card's
stars/forks/language pull from this one value — nothing else in the app
needs to change as you add repos.

Also update your name, email, social links, and `resumeUrl` in the same file.

## 3. (Recommended) Add a GitHub token

Unauthenticated GitHub API requests are capped at 60/hour, which you'll hit
fast during development. Create a token with **no scopes/permissions**
(public read access only) at
https://github.com/settings/tokens, then put it in `.env.local`:

```
GITHUB_TOKEN=ghp_xxxxxxxx
```

This raises the limit to 5,000/hour. Never commit `.env.local`.

## 4. Add your résumé

Drop a PDF at `public/resume.pdf` — the `/resume` page embeds it and the
home page's "Résumé" button links straight to it.

## 5. Fill in your real content

Everything content-related lives in `src/data/`, separate from the UI:

- `src/data/projects.ts` — the ten flagship projects. `repoName` must
  exactly match the GitHub repo name once you publish it; until then the
  card shows "repository not yet published" instead of breaking.
- `src/data/skills.ts` — skills grouped by domain, with 1-5 proficiency
  levels driving the bar charts on `/skills`.
- `src/data/experience.ts` — work experience and education timelines.

`src/app/about/page.tsx` has placeholder bio copy marked with comments —
replace it with your own voice, not ours.

## 6. Wire up the contact form

`src/app/api/contact/route.ts` is a stub that validates input and logs it —
it does not send real email yet. Pick one:

- **Resend** (resend.com) — a few lines, generous free tier
- **Formspree** — replace the form's fetch target, delete the API route
- Your own SMTP via Nodemailer

## 7. Deploy

Push to GitHub, import the repo on [Vercel](https://vercel.com), add
`GITHUB_TOKEN` as an environment variable in the Vercel dashboard, deploy.
Update `seo.siteUrl` in `config.ts` to your real domain first — it feeds
`sitemap.ts`, `robots.ts`, and Open Graph tags.

## Project structure

```
src/
  app/            Next.js App Router pages (one folder per route)
    api/          Route handlers (GitHub proxy, contact form)
  components/     UI components, all presentational
  data/           Your actual content — projects, skills, experience
  lib/
    config.ts     <- the one file to edit for GitHub username & identity
    github.ts     GitHub API client (cached, typed)
    utils.ts      Tailwind class merging helper
```

## What's stubbed vs. real

- **Real and working**: routing, GitHub API integration with caching,
  dark/light mode, responsive layout, accessible focus states, reduced-
  motion support, sitemap/robots, all ten project entries with real
  descriptions of what each system will do.
- **Stubbed on purpose**: the contact form doesn't send email yet (pick a
  provider above), the blog has no posts yet (react-markdown + gray-matter
  are installed and ready), and the ten project repos themselves don't
  exist yet — the cards gracefully show "not yet published" and will
  light up with live stars/forks/language automatically the moment each
  repo goes public, since everything reads from `repoName` via
  `src/lib/config.ts`.

## Building the ten repos

Per the original brief: build these one at a time to production standard
rather than all at once. Suggested order, roughly by dependency on skills
you're already strongest in: start with whichever of Contract Risk
Analyzer, Antitrust Market Analysis, or Insider Trading Detection maps
closest to coursework you've already done — momentum on the first repo
makes the rest faster.
