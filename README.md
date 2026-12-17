# Heli Patel — Portfolio

Source for my portfolio site: **[portfolio-hail4.vercel.app](https://portfolio-hail4.vercel.app)**

I'm a Data Science and Economics student at Rutgers University–New Brunswick, building tools
for economics, antitrust, and market analysis.

## Projects

| Project | What it does | Stack |
|---|---|---|
| [Antitrust Market Analysis](https://github.com/pheli1600-byte/antitrust-market-analysis) | HHI calculator and merger screen under the 2023 and 2010 DOJ/FTC Merger Guidelines | TypeScript, Next.js |
| [Merger Price-Effects Simulator](https://github.com/pheli1600-byte/merger-price-simulator) | Estimates logit demand by 2SLS and simulates post-merger prices | Python, SciPy, Streamlit |
| [Auction Simulator](https://github.com/pheli1600-byte/auction-simulator) | Monte Carlo comparison of four auction formats against auction theory | Java, JUnit |
| [Economic Shock Simulator](https://github.com/pheli1600-byte/economic-shock-simulator) | New Keynesian model of rate hikes, supply shocks and demand booms | Python, Streamlit |
| [Energy Demand Forecasting](https://github.com/pheli1600-byte/energy-demand-forecasting) | Day-ahead electricity demand forecasts from real grid and weather data | Python, scikit-learn |

## About this site

Built with Next.js 14 (App Router), TypeScript and Tailwind CSS, deployed on Vercel. Project cards
pull live repository stats from the GitHub API.

```bash
npm install
npm run dev     # http://localhost:3000
```

Content lives in `src/data/` (projects, skills, experience) and `src/lib/config.ts` (name, links).
An optional `GITHUB_TOKEN` in `.env.local` raises the GitHub API rate limit.
