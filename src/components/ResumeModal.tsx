import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  X, 
  Printer, 
  Download, 
  ExternalLink, 
  Mail, 
  Github, 
  Linkedin, 
  GraduationCap, 
  GitPullRequest, 
  CheckCircle2, 
  Award,
  Terminal
} from 'lucide-react';

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ResumeModal: React.FC<ResumeModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  const handlePrint = () => {
    window.print();
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/85 backdrop-blur-md overflow-y-auto">
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          className="relative w-full max-w-4xl bg-[#111318] border border-white/20 rounded-2xl shadow-2xl overflow-hidden my-auto"
        >
          {/* Header Controls (Hidden on Print) */}
          <div className="flex items-center justify-between p-4 sm:p-6 border-b border-white/10 bg-black/40 print:hidden">
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 rounded-full bg-emerald-400" />
              <span className="font-mono text-xs text-zinc-300 uppercase tracking-widest">
                CURRICULUM VITAE // HONEY KUMAR
              </span>
            </div>

            <div className="flex items-center gap-3">
              <button
                onClick={handlePrint}
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs font-semibold shadow-md shadow-blue-500/20 transition-all cursor-pointer"
              >
                <Printer className="w-3.5 h-3.5" />
                <span>Print / Save PDF</span>
              </button>

              <button
                onClick={onClose}
                className="p-1.5 rounded-xl bg-white/5 hover:bg-white/10 text-zinc-400 hover:text-white transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Printable Document Body */}
          <div className="p-6 sm:p-10 space-y-8 bg-[#0d0f14] text-zinc-200 print:bg-white print:text-black print:p-0">
            
            {/* Resume Header */}
            <div className="border-b border-white/10 pb-6 print:border-black/20">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <h1 className="text-3xl font-bold tracking-tight text-white print:text-black">
                    HONEY KUMAR
                  </h1>
                  <p className="text-sm font-mono text-blue-400 print:text-blue-700 mt-1">
                    Software Developer · Systems & AI Enthusiast · Open Source Contributor
                  </p>
                  <p className="text-xs text-zinc-400 print:text-zinc-600 mt-0.5">
                    URN: e26b07f0717 · Newton School of Technology (NST ADYPU)
                  </p>
                </div>

                <div className="text-xs font-mono space-y-1 text-zinc-300 print:text-zinc-700">
                  <div className="flex items-center gap-1.5">
                    <Mail className="w-3.5 h-3.5 text-blue-400 print:text-black" />
                    <span>honeysayswork@gmail.com</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Github className="w-3.5 h-3.5 text-blue-400 print:text-black" />
                    <span>github.com/honeysayswork-oss</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Linkedin className="w-3.5 h-3.5 text-blue-400 print:text-black" />
                    <span>linkedin.com/in/honey-kumar-87ba15395</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Education */}
            <div>
              <h2 className="text-xs font-mono uppercase tracking-widest text-blue-400 print:text-blue-800 font-bold mb-3">
                EDUCATION
              </h2>
              <div className="bg-white/[0.02] p-4 rounded-xl border border-white/5 print:border-none print:p-0">
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="text-sm font-bold text-white print:text-black">
                      B.Tech in Computer Science & Engineering (AI & Systems)
                    </h3>
                    <p className="text-xs text-zinc-400 print:text-zinc-600">
                      NST ADYPU (Newton School of Technology) · Pune, India
                    </p>
                  </div>
                  <span className="text-xs font-mono text-zinc-400 print:text-zinc-600">2025 - Present</span>
                </div>
                <p className="text-xs text-zinc-300 print:text-zinc-800 mt-2">
                  Coursework: Data Structures & Algorithms, Object-Oriented C++, Computer Systems Architecture, Operating Systems, Machine Learning Foundations.
                </p>
              </div>
            </div>

            {/* Open Source Engineering Experience */}
            <div>
              <h2 className="text-xs font-mono uppercase tracking-widest text-blue-400 print:text-blue-800 font-bold mb-3">
                OPEN SOURCE ENGINEERING EXPERIENCE
              </h2>
              
              <div className="space-y-4">
                <div className="bg-white/[0.02] p-4 rounded-xl border border-white/5 print:border-none print:p-0">
                  <div className="flex justify-between items-start mb-1">
                    <div>
                      <h3 className="text-sm font-bold text-white print:text-black">
                        Open-Source Contributor & Test Architect
                      </h3>
                      <p className="text-xs text-blue-400 print:text-blue-700 font-mono">
                        S-AI-Projects / C-Plus-Plus (GitHub)
                      </p>
                    </div>
                    <span className="text-xs font-mono text-zinc-400 print:text-zinc-600">2026</span>
                  </div>
                  <ul className="text-xs text-zinc-300 print:text-zinc-800 space-y-1.5 list-disc list-inside mt-2">
                    <li>Authored and submitted <strong>10 focused Pull Requests (PRs #42 - #51)</strong> resolving issues across circular queues, primality sieves, quicksort invariants, binary search bounds, linked list reversal, polyalphabetic ciphers, and Strassen matrix multiplication.</li>
                    <li>Developed automated regression test harnesses (<code className="font-mono text-blue-300 print:text-black">work/R22-T00X/check.py</code>) running clean compilations with <code className="font-mono">-Wall -Wextra -Wpedantic</code> flags and 100% test pass rates.</li>
                    <li>Conducted empirical Big-O execution profiling and mutation testing to verify that intentional code corruptions trigger hard test failures.</li>
                  </ul>
                </div>

                <div className="bg-white/[0.02] p-4 rounded-xl border border-white/5 print:border-none print:p-0">
                  <div className="flex justify-between items-start mb-1">
                    <div>
                      <h3 className="text-sm font-bold text-white print:text-black">
                        Hacktoberfest Contributor
                      </h3>
                      <p className="text-xs text-blue-400 print:text-blue-700 font-mono">
                        DigitalOcean & Open-Source Community
                      </p>
                    </div>
                    <span className="text-xs font-mono text-zinc-400 print:text-zinc-600">2024</span>
                  </div>
                  <ul className="text-xs text-zinc-300 print:text-zinc-800 space-y-1.5 list-disc list-inside mt-2">
                    <li>Contributed clean refactorings and algorithmic enhancements to open-source software repositories.</li>
                    <li>Collaborated on pull requests, adhering to git rebase etiquette, branch naming guidelines, and community code reviews.</li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Technical Skills */}
            <div>
              <h2 className="text-xs font-mono uppercase tracking-widest text-blue-400 print:text-blue-800 font-bold mb-3">
                TECHNICAL SKILLS
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
                <div className="p-3 bg-white/[0.02] rounded-xl border border-white/5 print:border-none print:p-0">
                  <span className="font-semibold text-white print:text-black block mb-1">Languages:</span>
                  <span className="text-zinc-400 print:text-zinc-700">C++ (C++17/20), Python 3, TypeScript, JavaScript (ES6+), HTML5, CSS3</span>
                </div>
                <div className="p-3 bg-white/[0.02] rounded-xl border border-white/5 print:border-none print:p-0">
                  <span className="font-semibold text-white print:text-black block mb-1">Frameworks & Web:</span>
                  <span className="text-zinc-400 print:text-zinc-700">React.js, Tailwind CSS, Framer Motion, Node.js, RESTful APIs, Vite</span>
                </div>
                <div className="p-3 bg-white/[0.02] rounded-xl border border-white/5 print:border-none print:p-0">
                  <span className="font-semibold text-white print:text-black block mb-1">Tools & Systems:</span>
                  <span className="text-zinc-400 print:text-zinc-700">Git, GitHub, CMake, Docker, Linux/macOS Shell, VS Code</span>
                </div>
              </div>
            </div>

            {/* Featured Projects Highlight */}
            <div>
              <h2 className="text-xs font-mono uppercase tracking-widest text-blue-400 print:text-blue-800 font-bold mb-3">
                FEATURED PRODUCTION PROJECTS
              </h2>
              <div className="space-y-3 text-xs">
                <div>
                  <div className="flex justify-between font-semibold text-white print:text-black">
                    <span>Kilari — Peer-to-Peer EV Smart Charging Network</span>
                    <span className="font-mono text-zinc-400 print:text-zinc-600">Next.js, Supabase, Tailwind, IoT</span>
                  </div>
                  <p className="text-zinc-400 print:text-zinc-700 mt-0.5">
                    Decentralized EV charger sharing platform featuring dual driver/host workspaces, ₹14/kWh smart billing, gate pass QR generation, and Bayesian host ratings.
                  </p>
                </div>
                <div>
                  <div className="flex justify-between font-semibold text-white print:text-black">
                    <span>Pulsar AI — Space-Themed Chat Bot</span>
                    <span className="font-mono text-zinc-400 print:text-zinc-600">Next.js 16, Groq SDK, Canvas WebGL</span>
                  </div>
                  <p className="text-zinc-400 print:text-zinc-700 mt-0.5">
                    Grok-inspired real-time AI interface featuring streaming LLM completion, 3 distinct AI personalities, cosmic prompt suggestions, and dynamic starfield physics.
                  </p>
                </div>
                <div>
                  <div className="flex justify-between font-semibold text-white print:text-black">
                    <span>Tripmate — AI Smart Travel Companion</span>
                    <span className="font-mono text-zinc-400 print:text-zinc-600">React, TypeScript, Mobile Web</span>
                  </div>
                  <p className="text-zinc-400 print:text-zinc-700 mt-0.5">
                    Multi-day algorithmic itinerary builder combining curated local exploration, interactive vertical VIBES reels, and real-time emergency Guardian check-in protocol.
                  </p>
                </div>
                <div>
                  <div className="flex justify-between font-semibold text-white print:text-black">
                    <span>S&AI Open-Source Verification Suite</span>
                    <span className="font-mono text-zinc-400 print:text-zinc-600">C++17, Python 3, CMake</span>
                  </div>
                  <p className="text-zinc-400 print:text-zinc-700 mt-0.5">
                    Automated testing framework enforcing invariant contracts, edge boundary analyses, and mutation verification across 10 algorithmic modules.
                  </p>
                </div>
              </div>
            </div>

          </div>

          {/* Modal Footer Controls (Hidden on Print) */}
          <div className="p-4 sm:p-6 border-t border-white/10 bg-black/40 flex items-center justify-end gap-3 print:hidden">
            <button
              onClick={onClose}
              className="px-4 py-2 rounded-xl bg-white/5 hover:bg-white/10 text-zinc-300 hover:text-white text-xs font-mono transition-colors cursor-pointer"
            >
              Close
            </button>
            <button
              onClick={handlePrint}
              className="inline-flex items-center gap-1.5 px-5 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs font-semibold shadow-md shadow-blue-500/20 transition-all cursor-pointer"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Download / Save as PDF</span>
            </button>
          </div>

        </motion.div>
      </div>
    </AnimatePresence>
  );
};
