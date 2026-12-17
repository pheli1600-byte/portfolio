export interface TimelineEntry {
  organization: string;
  title: string;
  start: string;
  end: string; // "Present" allowed
  location?: string;
  bullets: string[];
}

export const experience: TimelineEntry[] = [
  {
    organization: "Rutgers University Learning Centers",
    title: "Undergraduate Course Assistant",
    start: "Sept 2026",
    end: "Present",
    location: "New Brunswick, NJ",
    bullets: [
      "Evaluate student essays for Principles of Literary Studies and write feedback on argument structure, use of evidence, and clarity",
      "Coach students one-on-one on building and defending written arguments",
    ],
  },
  {
    organization: "Private Statistics Tutor",
    title: "Statistics Tutor",
    start: "May 2026",
    end: "Present",
    location: "Freehold, NJ",
    bullets: [
      "Tutor college students in intro statistics: probability, distributions, hypothesis testing, and inference",
      "Design custom practice problems and adapt explanations to each student's learning style",
    ],
  },
  {
    organization: "Jay Vaingankar for Congress",
    title: "Campaign Intern",
    start: "Feb 2026",
    end: "Present",
    bullets: [
      "Analyzed voter engagement patterns and the reach of campaign messaging to help the team decide where to focus outreach",
      "Supported constituent outreach, canvassing strategy, and community events for a U.S. House race",
    ],
  },
  {
    organization: "Rutgers Undergraduate Law Review",
    title: "External Submission Writer",
    start: "Feb 2026",
    end: "Present",
    bullets: [
      "Published a paper in the Spring 2026 edition on the ethics of patient data privacy and the gaps in HIPAA protections as health records move online",
    ],
  },
];

export interface EducationEntry {
  institution: string;
  degree: string;
  start?: string;
  end: string;
  details: string[];
}

export const education: EducationEntry[] = [
  {
    institution: "Rutgers University–New Brunswick",
    degree: "B.S. in Data Science and Economics",
    end: "Expected May 2028",
    details: [
      "GPA: 3.6 / 4.0",
      "Relevant coursework: Intermediate Microeconomics, Econometrics (Spring 2027), Data 101, Inferential Statistics for Data Science, Information Visualization, Calculus I & II",
      "Activities: Rutgers Pre-Law Society (inducted member), Women in Data Science at Rutgers",
    ],
  },
];
