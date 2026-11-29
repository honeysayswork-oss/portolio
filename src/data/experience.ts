export interface Milestone {
  year: string;
  title: string;
  organization: string;
  role: string;
  description: string;
  achievements: string[];
  tags: string[];
}

export const milestones: Milestone[] = [
  {
    year: "2026 - Present",
    title: "S&AI Open-Source Contributor",
    organization: "S-AI-Projects (GitHub Organization)",
    role: "Open Source Engineer & Test Architect",
    description: "Contributed 10 focused Pull Requests to the C-Plus-Plus repository, establishing strict regression suites, formal contract documentation, mutation resistance, and complexity benchmarking.",
    achievements: [
      "10/10 Pull Requests submitted in full compliance with the organization rubric.",
      "Engineered automated python check runners (work/R22-T00X/check.py) with zero compiler warnings.",
      "Verified empirical O(N*M) complexity scaling with isolated high-resolution timing harnesses."
    ],
    tags: ["Open Source", "C++17", "Python", "CI/CD", "Quality Assurance"]
  },
  {
    year: "2026",
    title: "Hacktoberfest Participant & Community Contributor",
    organization: "DigitalOcean / Open Source Community",
    role: "Open Source Developer",
    description: "Actively collaborated on public repositories, resolving open issues, refactoring algorithmic modules, and improving developer documentation.",
    achievements: [
      "Merged quality pull requests across active open-source repositories.",
      "Enhanced code readability and replaced legacy magic numbers with modern type-safe constants."
    ],
    tags: ["Hacktoberfest", "Git", "Collaboration", "Community"]
  },
  {
    year: "2025 - Present",
    title: "B.Tech in Computer Science & Engineering",
    organization: "NST ADYPU (Newton School of Technology)",
    role: "Undergraduate Student",
    description: "Pursuing rigorous coursework in Data Structures, Algorithms, Systems Programming, Computer Networks, and Artificial Intelligence.",
    achievements: [
      "Deep practical experience in C++, Python, and full-stack development.",
      "Active participant in tech hackathons, coding sprints, and peer technical reviews."
    ],
    tags: ["Computer Science", "Systems Programming", "Algorithms", "AI"]
  }
];
