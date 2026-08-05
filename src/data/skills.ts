export interface SkillGroup {
  domain: string;
  skills: { name: string; level: number }[]; // level: 1-5
}

// Edit these to reflect your real proficiency — the level drives the
// bar chart on the Skills page, so keep it honest rather than maxed out.
export const skillGroups: SkillGroup[] = [
  {
    domain: "Programming",
    skills: [
      { name: "Python", level: 4 },
      { name: "TypeScript", level: 3 },
      { name: "JavaScript", level: 3 },
      { name: "SQL", level: 4 },
      { name: "Java", level: 3 },
      { name: "R", level: 3 },
    ],
  },
  {
    domain: "Machine Learning",
    skills: [
      { name: "scikit-learn", level: 3 },
      { name: "PyTorch", level: 2 },
      { name: "Embeddings / RAG", level: 3 },
      { name: "Time Series Forecasting", level: 3 },
    ],
  },
  {
    domain: "Backend",
    skills: [
      { name: "FastAPI", level: 3 },
      { name: "Node.js", level: 2 },
      { name: "REST API Design", level: 3 },
    ],
  },
  {
    domain: "Databases",
    skills: [
      { name: "PostgreSQL", level: 3 },
      { name: "pgvector", level: 2 },
      { name: "Neo4j", level: 2 },
    ],
  },
  {
    domain: "Cloud",
    skills: [
      { name: "AWS", level: 2 },
      { name: "Docker", level: 3 },
      { name: "GitHub Actions / CI", level: 3 },
    ],
  },
  {
    domain: "Data Engineering",
    skills: [
      { name: "pandas", level: 4 },
      { name: "ETL Pipelines", level: 3 },
      { name: "Kafka", level: 2 },
    ],
  },
  {
    domain: "Visualization",
    skills: [
      { name: "D3.js", level: 2 },
      { name: "Plotly", level: 3 },
      { name: "Recharts", level: 3 },
    ],
  },
  {
    domain: "Developer Tools",
    skills: [
      { name: "Git", level: 4 },
      { name: "Docker", level: 3 },
      { name: "Linux / Bash", level: 3 },
    ],
  },
];
