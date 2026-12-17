export type ProjectCategory =
  | "Legal Tech"
  | "Finance"
  | "Economics"
  | "AI/ML"
  | "Data Systems";

export interface Project {
  /** Must exactly match the GitHub repo name once it exists. */
  repoName: string;
  title: string;
  category: ProjectCategory[];
  oneLiner: string;
  problem: string;
  approach: string[];
  stack: string[];
  status: "planned" | "in-progress" | "live";
}

const allProjects: Project[] = [
  {
    repoName: "antitrust-market-analysis",
    title: "Antitrust Market Analysis Platform",
    category: ["Economics", "Legal Tech"],
    oneLiner:
      "Interactive HHI calculator and merger screen under the 2023 and 2010 DOJ/FTC Merger Guidelines.",
    problem:
      "Checking whether a merger crosses the agencies' concentration thresholds is usually done by hand in static spreadsheets.",
    approach: [
      "Live HHI calculator with editable market shares and a pie-chart breakdown",
      "Two-firm merger screen showing pre/post HHI and the change in HHI (2ab)",
      "Toggle between the 2023 and 2010 guideline thresholds and presumptions",
      "Unit-tested core logic and a methodology page citing the guidelines",
    ],
    stack: ["TypeScript", "Next.js", "React", "Vitest"],
    status: "live",
  },
  {
    repoName: "merger-price-simulator",
    title: "Merger Price-Effects Simulator",
    category: ["Economics", "Legal Tech"],
    oneLiner:
      "Predicts how much prices rise after a merger using estimated demand and a Bertrand pricing model.",
    problem:
      "HHI shows a market is concentrated but not how much prices will go up. Antitrust economists answer that with merger simulation.",
    approach: [
      "Logit demand estimated by 2SLS with product fixed effects on 2,256 cereal product-markets",
      "Marginal costs recovered from firms' pricing first-order conditions",
      "Post-merger Bertrand-Nash prices solved for all 94 markets and every firm pair",
      "HHI, GUPPI, consumer surplus and cost-efficiency scenarios compared side by side",
    ],
    stack: ["Python", "NumPy", "SciPy", "pandas", "Streamlit"],
    status: "live",
  },
  {
    repoName: "auction-simulator",
    title: "Auction Simulator",
    category: ["Economics"],
    oneLiner:
      "Monte Carlo simulation of first-price, second-price, English and Dutch auctions, checked against auction theory.",
    problem:
      "Sellers choose auction rules and reserve prices, but which earns more depends on how bidders behave.",
    approach: [
      "Four auction formats behind one Java interface, each with its equilibrium bidding strategy",
      "Reproduces the Revenue Equivalence Theorem across 2 to 10 bidders",
      "Reserve-price sweep recovers the optimal reserve and its efficiency cost",
      "Risk-averse bidders break equivalence; 18 JUnit tests verify results against theory",
    ],
    stack: ["Java", "Maven", "JUnit"],
    status: "live",
  },
  {
    repoName: "economic-shock-simulator",
    title: "Economic Shock Simulator",
    category: ["Economics"],
    oneLiner:
      "Interactive New Keynesian model showing how rate hikes, supply shocks and demand booms move GDP, inflation and unemployment.",
    problem:
      "Macroeconomic intuition is hard to build without a hands-on model connecting interest rates, inflation, output and employment.",
    approach: [
      "Three-equation New Keynesian model (IS curve, Phillips curve, Taylor rule)",
      "Solved exactly by the method of undetermined coefficients",
      "Preset scenarios and sliders for shocks and central-bank aggressiveness",
      "Shows the supply-shock trade-off, the divine coincidence and the Taylor principle",
    ],
    stack: ["Python", "NumPy", "Plotly", "Streamlit"],
    status: "live",
  },
  {
    repoName: "energy-demand-forecasting",
    title: "Day-Ahead Energy Demand Forecasting",
    category: ["Data Systems", "AI/ML"],
    oneLiner:
      "Forecasts tomorrow's hourly electricity demand in Victoria, Australia from 3 years of real grid and weather data.",
    problem:
      "Grid operators schedule power plants a day ahead, and errors are most costly during heatwave peaks.",
    approach: [
      "Leak-free day-ahead features: calendar, heating/cooling degrees, 24h and 168h lags",
      "Seasonal-naive benchmark vs. linear regression vs. gradient boosting",
      "Out-of-sample backtest on all of 2014: 2.9% MAPE, 59% better than the benchmark",
      "Error analysis shows tree models fail to extrapolate in record heat",
    ],
    stack: ["Python", "pandas", "scikit-learn", "Streamlit"],
    status: "live",
  },
  {
    repoName: "contract-risk-analyzer",
    title: "AI Contract Risk Analyzer",
    category: ["Legal Tech", "AI/ML"],
    oneLiner:
      "Upload a contract, get a clause-level risk report with redline-ready comparisons.",
    problem:
      "Junior associates and small legal teams spend hours manually flagging indemnification, liability, and termination clauses in vendor and NDA contracts.",
    approach: [
      "OCR ingestion for scanned PDFs, structured parsing for native text",
      "Clause segmentation + embeddings for semantic search across a contract library",
      "RAG pipeline over a labeled clause-risk dataset to flag non-standard terms",
      "Version diffing to highlight what changed between contract drafts",
    ],
    stack: ["Python", "FastAPI", "pgvector", "LangChain", "Next.js"],
    status: "planned",
  },
  {
    repoName: "fraud-investigation-platform",
    title: "Financial Fraud Investigation Platform",
    category: ["Finance", "Data Systems"],
    oneLiner:
      "A graph-native workbench for investigators to trace money movement and resolve entities.",
    problem:
      "Fraud rings hide behind shell entities and layered transactions that tabular tools flatten and obscure.",
    approach: [
      "Graph database schema modeling accounts, entities, and transactions",
      "Entity resolution to collapse near-duplicate identities",
      "Anomaly scoring on transaction graphs (community detection, degree shifts)",
      "Interactive investigator dashboard for tracing multi-hop transaction paths",
    ],
    stack: ["Neo4j", "Python", "NetworkX", "React", "D3.js"],
    status: "planned",
  },
  {
    repoName: "legal-research-assistant",
    title: "AI Legal Research Assistant",
    category: ["Legal Tech", "AI/ML"],
    oneLiner:
      "Semantic case search with a citation graph and precedent recommendations.",
    problem:
      "Keyword-based case search misses conceptually relevant precedent that doesn't share vocabulary.",
    approach: [
      "Semantic embeddings over case text for concept-level search",
      "Citation graph construction to surface influential precedent",
      "Case clustering by legal issue rather than jurisdiction alone",
      "LLM-generated opinion summaries with citation grounding",
    ],
    stack: ["Python", "pgvector", "Neo4j", "FastAPI"],
    status: "planned",
  },
  {
    repoName: "insider-trading-detection",
    title: "Insider Trading Detection Engine",
    category: ["Finance", "AI/ML"],
    oneLiner:
      "Time-series and graph analytics that flag suspicious trading ahead of material events.",
    problem:
      "Suspicious trading patterns around earnings and M&A announcements are subtle and easy to miss in raw trade logs.",
    approach: [
      "Time-series anomaly detection on trade volume/price ahead of disclosed events",
      "Relationship graph linking traders to insiders and disclosed events",
      "Alert dashboard ranking flagged trades by composite risk score",
    ],
    stack: ["Python", "pandas", "scikit-learn", "NetworkX", "React"],
    status: "planned",
  },
  {
    repoName: "supply-chain-intelligence",
    title: "Smart Supply Chain Intelligence Platform",
    category: ["Data Systems", "AI/ML"],
    oneLiner:
      "Forecasts shortages and disruptions from streaming logistics signals.",
    problem:
      "Supply chain disruptions are usually noticed after they've already caused delays.",
    approach: [
      "Streaming ingestion of shipment/logistics events",
      "Disruption + shortage forecasting models",
      "Logistics optimization recommendations under constraints",
    ],
    stack: ["Python", "Kafka", "scikit-learn", "React"],
    status: "planned",
  },
  {
    repoName: "resume-intelligence-platform",
    title: "Resume Intelligence Platform",
    category: ["AI/ML", "Data Systems"],
    oneLiner:
      "Parses resumes into structured skill graphs and ranks candidates against a role profile.",
    problem:
      "Recruiters manually re-key resume data and skim for keyword matches, which is slow and inconsistent.",
    approach: [
      "Resume parsing into structured fields (skills, experience, education)",
      "Embedding-based skill extraction and role-fit scoring",
      "Recruiter dashboard for ranked candidate review",
    ],
    stack: ["Python", "spaCy", "pgvector", "React"],
    status: "planned",
  },
  {
    repoName: "urban-infrastructure-digital-twin",
    title: "Urban Infrastructure Digital Twin",
    category: ["Data Systems", "Economics"],
    oneLiner:
      "A simulation engine for traffic, transit, and population growth scenarios.",
    problem:
      "City planners test infrastructure changes in the real world because good simulation tooling is inaccessible outside specialized firms.",
    approach: [
      "Graph-based road/transit network model",
      "Traffic flow simulation under different infrastructure scenarios",
      "Population growth projections feeding transit capacity planning",
    ],
    stack: ["Python", "NetworkX", "React Three Fiber", "D3.js"],
    status: "planned",
  },
];

/**
 * Only projects that are actually built are shown on the site.
 * To show one again later, set its status to "in-progress" or "live".
 */
export const projects: Project[] = allProjects.filter((p) => p.status !== "planned");
