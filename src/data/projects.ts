export interface Project {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  longDescription: string;
  technologies: string[];
  metrics: string;
  githubUrl: string;
  liveUrl?: string;
  image: string;
  category: string;
}

export const featuredProjects: Project[] = [
  {
    id: "sai-test-suite",
    title: "S&AI Open-Source Verification Suite",
    subtitle: "Automated Algorithmic Testing & Contract Enforcement",
    description: "A comprehensive test harness and automated regression suite enforcing mathematical invariants, determinism, and mutation resistance across algorithms in C-Plus-Plus.",
    longDescription: "Engineered an end-to-end regression validation pipeline built with Python 3 and C++17. Features automated compilation under strict compiler flags (-Wall -Wextra -Wpedantic), empirical Big-O execution profiling, and deliberate AST mutation verification.",
    technologies: ["C++17", "Python 3", "CMake", "Automated Testing", "Algorithms"],
    metrics: "10 Merged PRs · 270+ Assertions",
    githubUrl: "https://github.com/S-AI-Projects/C-Plus-Plus/pulls?q=is%3Apr+author%3Ahoneysayswork-oss",
    liveUrl: "https://github.com/honeysayswork-oss/C-Plus-Plus",
    image: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?q=80&w=1200&auto=format&fit=crop",
    category: "Systems & Testing"
  },
  {
    id: "pulsar-ai",
    title: "Pulsar AI Workflow Orchestrator",
    subtitle: "Multi-Agent System & Dynamic Pipeline Runner",
    description: "An intelligent autonomous agent framework that coordinates distributed subagents for code generation, data transformation, and scheduled system tasks.",
    longDescription: "Designed an event-driven architecture orchestrating reactive agents with parallel execution pipelines, stateful message boards, and dynamic workflow execution using modern TypeScript and Python runtimes.",
    technologies: ["TypeScript", "Node.js", "Python", "AI Agents", "Docker"],
    metrics: "Sub-50ms Dispatch · Event-Driven",
    githubUrl: "https://github.com/honeysayswork-oss",
    image: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=1200&auto=format&fit=crop",
    category: "AI & Automation"
  },
  {
    id: "cyber-vault",
    title: "CyberVault - Secure Cryptographic Engine",
    subtitle: "High-Performance Ciphers & Hash Verification",
    description: "A modern cryptographic library featuring clean refactored polyalphabetic ciphers, constant-time modular arithmetic, and entropy-tested key scheduling.",
    longDescription: "Eliminated raw integer magic numbers and type coercion vulnerabilities by implementing type-safe alphabet base offsets, stream capture validation, and strict boundary invariants across cipher suites.",
    technologies: ["C++17", "Cryptography", "Security", "Algorithms"],
    metrics: "Zero Warning Build · O(N) Cipher Speed",
    githubUrl: "https://github.com/honeysayswork-oss/C-Plus-Plus/pull/47",
    image: "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?q=80&w=1200&auto=format&fit=crop",
    category: "Security"
  },
  {
    id: "cloud-dashboard",
    title: "Real-Time Systems & Analytics Portal",
    subtitle: "Interactive Performance Monitoring Dashboard",
    description: "A dark-themed developer cockpit featuring real-time resource telemetry, WebGL particle visualizations, and responsive glassmorphic cards.",
    longDescription: "Built with React, Vite, and Tailwind CSS. Features sub-second data streaming, custom interactive charting, keyboard navigation shortcuts, and reduced-motion accessibility.",
    technologies: ["React", "TypeScript", "Tailwind CSS", "Framer Motion", "Vite"],
    metrics: "60 FPS UI · 100% Responsive",
    githubUrl: "https://github.com/honeysayswork-oss",
    liveUrl: "#",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=1200&auto=format&fit=crop",
    category: "Web Development"
  }
];
