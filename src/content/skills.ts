export type SkillLevel = "expert" | "proficient" | "familiar";

export type Skill = {
  name: string;
  level: SkillLevel;
};

export type SkillCategory = {
  title: string;
  skills: Skill[];
};

export const LEVEL_LABELS: Record<SkillLevel, string> = {
  expert: "Expert — daily use, deep production experience",
  proficient: "Proficient — regular production use",
  familiar: "Familiar — working knowledge, growing depth",
};

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    title: "Core",
    skills: [
      { name: "JavaScript (ES6+)", level: "expert" },
      { name: "React.js", level: "expert" },
      { name: "HTML5", level: "expert" },
      { name: "CSS3", level: "expert" },
    ],
  },
  {
    title: "Frontend Engineering",
    skills: [
      { name: "Redux / Redux Toolkit", level: "expert" },
      { name: "Component Architecture", level: "expert" },
      { name: "State Management", level: "expert" },
      { name: "Performance Optimisation", level: "proficient" },
      { name: "Responsive Design", level: "proficient" },
      { name: "Accessibility (WCAG)", level: "proficient" },
      { name: "TypeScript", level: "familiar" },
      { name: "Next.js", level: "proficient" },
    ],
  },
  {
    title: "Engineering Practices",
    skills: [
      { name: "REST API Integration", level: "expert" },
      { name: "Debugging & Troubleshooting", level: "expert" },
      { name: "Code Reviews", level: "expert" },
      { name: "Jest / React Testing Library", level: "proficient" },
      { name: "Git", level: "expert" },
      { name: "Mentoring", level: "proficient" },
    ],
  },
];
