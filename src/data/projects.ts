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
  logo?: string;
  category: string;
  featured?: boolean;
}

export const featuredProjects: Project[] = [
  {
    id: "kilari",
    title: "Kilari — Smart EV Charging Network",
    subtitle: "P2P Charger Sharing, Smart Metering & Gate Pass Protocol",
    description: "A decentralized peer-to-peer EV charging ecosystem connecting electric vehicle drivers with private charger hosts. Features real-time slot booking, dynamic gate pass QR generation, route-ease score rankings, and automated session metering.",
    longDescription: "Architected a dual-workspace web application with dedicated Driver and Charger Owner interfaces. Implemented a fixed ₹14/kWh smart billing model, Bayesian host health and rating aggregation, and an interactive booking lifecycle: slot discovery → host approval → payment tokenization → illustrative gate-pass generation.",
    technologies: ["Next.js", "TypeScript", "Supabase", "Tailwind CSS", "IoT Metering", "Bayesian Scoring"],
    metrics: "Fixed ₹14/kWh · Dual Workspace · 6-Step Stepper",
    githubUrl: "https://github.com/honeysayswork-oss",
    image: "https://images.unsplash.com/photo-1593941707882-a5bba14938c7?q=80&w=1200&auto=format&fit=crop",
    logo: "/assets/kilari-logo.png",
    category: "EV Infrastructure & IoT",
    featured: true
  },
  {
    id: "pulsar-ai",
    title: "Pulsar AI — Space-Themed Chat Bot",
    subtitle: "Grok-Inspired Real-Time AI Chat with Cosmic Visualizations",
    description: "A high-performance space-themed conversational AI interface powered by Groq API, featuring real-time token streaming, multi-model selection (GPT-OSS 120B, 20B, Qwen 3.8 27B), and live canvas starfield particle physics.",
    longDescription: "Engineered an event-driven conversational interface built with Next.js 16 App Router, TypeScript, and Tailwind CSS v4. Features 3 distinct AI personalities (Space Oracle, Grok Outlaw, Quantum Engineer), interactive cosmic prompts, sub-second latency via Groq SDK streaming, and an interactive particle starfield background.",
    technologies: ["Next.js 16", "Groq SDK", "TypeScript", "Tailwind CSS v4", "HTML5 Canvas", "Streaming AI"],
    metrics: "Sub-50ms Streaming · Multi-Model Support",
    githubUrl: "https://github.com/honeysayswork-oss/pulsar-ai",
    image: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=1200&auto=format&fit=crop",
    logo: "/assets/pulsar-ai-logo.png",
    category: "Generative AI & LLMs",
    featured: true
  },
  {
    id: "tripmate",
    title: "Tripmate — AI Smart Travel Companion",
    subtitle: "Dynamic Multi-Day Itinerary Engine & Traveler Safety Protocol",
    description: "An intuitive travel companion combining curated local outing discovery with multi-day algorithmic itinerary generation, interactive vertical VIBES reels, and a real-time traveler Guardian connection system.",
    longDescription: "Designed an end-to-end trip exploration and execution application. Captures travel origin, destination, dates, mood, transport, and budget to construct customized day-by-day itineraries. Features interactive VIBES media feeds for discovery and an emergency Guardian connection code system for shared safety monitoring.",
    technologies: ["React", "TypeScript", "Tailwind CSS", "Travel AI", "Location APIs", "Framer Motion"],
    metrics: "Curated Itineraries · Guardian Protocol · 75% Ready",
    githubUrl: "https://github.com/honeysayswork-oss",
    image: "https://images.unsplash.com/photo-1488646953014-85cb44e25828?q=80&w=1200&auto=format&fit=crop",
    logo: "/assets/tripmate-logo.png",
    category: "Travel Tech & Mobile Web",
    featured: true
  },
  {
    id: "sai-test-suite",
    title: "S&AI Open-Source Verification Suite",
    subtitle: "Automated Algorithmic Testing & Contract Enforcement in C++17",
    description: "A comprehensive test harness and automated regression suite enforcing mathematical invariants, determinism, and mutation resistance across algorithms in C-Plus-Plus.",
    longDescription: "Engineered an end-to-end regression validation pipeline built with Python 3 and C++17. Features automated compilation under strict compiler flags (-Wall -Wextra -Wpedantic), empirical Big-O execution profiling, and deliberate AST mutation verification.",
    technologies: ["C++17", "Python 3", "CMake", "Automated Testing", "Algorithms"],
    metrics: "10 Merged PRs · 270+ Assertions",
    githubUrl: "https://github.com/S-AI-Projects/C-Plus-Plus/pulls?q=is%3Apr+author%3Ahoneysayswork-oss",
    liveUrl: "https://github.com/honeysayswork-oss/C-Plus-Plus",
    image: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?q=80&w=1200&auto=format&fit=crop",
    category: "Systems & Testing",
    featured: true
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
