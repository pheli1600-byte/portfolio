export interface SkillGroup {
  domain: string;
  skills: string[];
}

export const skillGroups: SkillGroup[] = [
  {
    domain: "Programming",
    skills: ["Python", "R", "SQL", "Java", "TypeScript", "JavaScript", "HTML"],
  },
  {
    domain: "Data & Visualization",
    skills: ["pandas", "NumPy", "SciPy", "scikit-learn", "Plotly", "Matplotlib", "Tableau", "Excel"],
  },
  {
    domain: "Economics Methods",
    skills: [
      "Demand estimation (2SLS / instrumental variables)",
      "Merger simulation, HHI & GUPPI",
      "Time-series forecasting",
      "Monte Carlo simulation",
      "Macroeconomic modeling",
    ],
  },
  {
    domain: "Tools",
    skills: ["Git & GitHub Actions", "React / Next.js", "Streamlit", "Maven & JUnit", "pytest"],
  },
];
