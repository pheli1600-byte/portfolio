export interface TimelineEntry {
  organization: string;
  title: string;
  start: string;
  end: string; // "Present" allowed
  location?: string;
  bullets: string[];
}

// Placeholder entries — replace with your real roles. Keep bullets
// outcome-first ("reduced X by Y%") rather than task lists.
export const experience: TimelineEntry[] = [
  {
    organization: "Your Company / Lab",
    title: "Your Role",
    start: "Month Year",
    end: "Present",
    location: "City, State",
    bullets: [
      "Replace with a concrete, outcome-first accomplishment.",
      "Replace with a second accomplishment, ideally with a number.",
    ],
  },
];

export interface EducationEntry {
  institution: string;
  degree: string;
  start: string;
  end: string;
  details: string[];
}

export const education: EducationEntry[] = [
  {
    institution: "Your University",
    degree: "B.S. in Data Science, Minor in Quantitative Economics",
    start: "Year",
    end: "Expected Year",
    details: [
      "Relevant coursework: replace with your actual courses.",
      "Clubs / organizations: replace as applicable.",
    ],
  },
];
