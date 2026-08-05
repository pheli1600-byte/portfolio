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

export const projects: Project[] = [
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
    repoName: "antitrust-market-analysis",
    title: "Antitrust Market Analysis Platform",
    category: ["Economics", "Legal Tech"],
    oneLiner:
      "Interactive HHI and merger-simulation tooling for competitive market analysis.",
    problem:
      "Assessing merger impact requires modeling market concentration shifts, which is usually done in static spreadsheets.",
    approach: [
      "HHI calculator with live market-share inputs",
      "Pre/post-merger concentration simulation",
      "Competitive effects visualizations across market segments",
      "Exportable analysis suitable for a regulatory filing appendix",
    ],
    stack: ["Python", "Plotly", "Next.js", "TypeScript"],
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
    repoName: "economic-shock-simulator",
    title: "Economic Shock Simulator",
    category: ["Economics"],
    oneLiner:
      "An interactive macro model for exploring how rate, inflation, and trade shocks propagate.",
    problem:
      "Macroeconomic intuition is hard to build without a hands-on model connecting interest rates, inflation, GDP, and employment.",
    approach: [
      "Simplified structural macro model (IS-LM / Phillips curve inspired)",
      "Interactive shock inputs (rate change, supply shock, demand shock)",
      "Dashboard visualizing propagation across GDP, employment, and trade balance",
    ],
    stack: ["Python", "NumPy", "Plotly", "Next.js"],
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
    repoName: "energy-demand-forecasting",
    title: "Energy Demand Forecasting Platform",
    category: ["Data Systems", "AI/ML"],
    oneLiner:
      "Weather-aware time-series forecasting for regional energy demand.",
    problem:
      "Grid operators need demand forecasts that account for weather volatility, not just historical seasonality.",
    approach: [
      "Weather API integration as exogenous forecasting features",
      "Time-series forecasting models (e.g. gradient boosted trees vs. seasonal baselines)",
      "Interactive dashboard for forecast vs. actual and optimization scenarios",
    ],
    stack: ["Python", "pandas", "Prophet/XGBoost", "Next.js"],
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
