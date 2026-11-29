export interface SkillCategory {
  title: string;
  description: string;
  skills: { name: string; level: string; icon: string }[];
}

export const skillCategories: SkillCategory[] = [
  {
    title: "Programming Languages",
    description: "Core languages for high-performance software engineering, systems programming, and scripting.",
    skills: [
      { name: "C++ (C++17/20)", level: "Advanced", icon: "Code2" },
      { name: "Python 3", level: "Advanced", icon: "Terminal" },
      { name: "TypeScript", level: "Proficient", icon: "FileCode" },
      { name: "JavaScript (ES6+)", level: "Proficient", icon: "Cpu" },
      { name: "HTML5 & CSS3", level: "Expert", icon: "Layout" }
    ]
  },
  {
    title: "Development & Frameworks",
    description: "Frameworks and patterns for building scalable, responsive modern web apps and distributed systems.",
    skills: [
      { name: "React.js", level: "Proficient", icon: "Layers" },
      { name: "Tailwind CSS", level: "Expert", icon: "Palette" },
      { name: "Framer Motion", level: "Proficient", icon: "Sparkles" },
      { name: "Node.js & Express", level: "Proficient", icon: "Server" },
      { name: "RESTful APIs", level: "Advanced", icon: "Network" }
    ]
  },
  {
    title: "Tools, Systems & DevOps",
    description: "Developer tooling, containerization, compilers, and version control infrastructure.",
    skills: [
      { name: "Git & GitHub", level: "Expert", icon: "GitBranch" },
      { name: "Docker", level: "Familiar", icon: "Box" },
      { name: "CMake", level: "Proficient", icon: "Wrench" },
      { name: "VS Code & Neovim", level: "Advanced", icon: "Monitor" },
      { name: "macOS / Linux Terminal", level: "Advanced", icon: "TerminalSquare" }
    ]
  }
];
