import React from 'react';
import { motion } from 'framer-motion';
import { 
  FileText, 
  Terminal, 
  Cpu, 
  Award, 
  GitPullRequest, 
  GraduationCap, 
  CheckCircle2, 
  Sparkles,
  ArrowRight
} from 'lucide-react';
import { TiltCard } from './TiltCard';
import { sound } from '../utils/audio';

interface AboutProps {
  onOpenResume: () => void;
}

export const About: React.FC<AboutProps> = ({ onOpenResume }) => {
  const stats = [
    { label: "S&AI Pull Requests", value: "10 / 10", icon: GitPullRequest, color: "text-blue-400" },
    { label: "Regression Tests", value: "30+ Passing", icon: CheckCircle2, color: "text-emerald-400" },
    { label: "Algorithm Invariants", value: "100% Strict", icon: Cpu, color: "text-purple-400" },
    { label: "Hacktoberfest '24", value: "Contributor", icon: Award, color: "text-amber-400" }
  ];

  const highlights = [
    {
      title: "Algorithmic Precision & Invariant Contracts",
      desc: "Proven track record locking down contracts, proving Big-O complexity bounds, and testing edge boundaries across core C++ algorithms."
    },
    {
      title: "Open-Source Collaboration",
      desc: "Active participant in the global open-source community, adhering strictly to git etiquette, code reviews, and reproducible builds."
    },
    {
      title: "Full-Stack & Systems Engineering",
      desc: "Bridging low-level systems knowledge (C++, memory management, algorithms) with modern reactive frontend interfaces (React, TypeScript, Tailwind)."
    },
    {
      title: "Undergraduate at NST ADYPU",
      desc: "Pursuing B.Tech Computer Science & Artificial Intelligence with high academic rigor and relentless passion for shipping robust code."
    }
  ];

  return (
    <section id="about" className="py-24 relative overflow-hidden bg-[#08090C]">
      {/* Background Japanese Watermark & Lighting */}
      <div className="absolute top-10 right-10 text-[12rem] font-bold text-white/[0.015] select-none pointer-events-none font-mono">
        開発者
      </div>
      <div className="absolute -left-40 top-1/3 w-96 h-96 bg-blue-600/10 rounded-full blur-[128px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center md:text-left mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-xs font-mono tracking-widest uppercase mb-3">
            <Sparkles className="w-3.5 h-3.5" />
            01 // Profile & Invariants
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-white">
            ABOUT <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-sky-300 to-indigo-400">ME</span>
          </h2>
          <p className="mt-3 text-zinc-400 max-w-2xl text-base sm:text-lg">
            Engineering robust software through first principles, rigorous regression testing, and modern digital aesthetics.
          </p>
        </div>

        {/* Two-Column Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Futuristic Cyber Avatar & ID Card */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-5"
          >
            <TiltCard 
              className="p-1 bg-gradient-to-r from-blue-600/40 via-indigo-600/20 to-sky-500/40 shadow-xl"
              glowColor="rgba(0, 229, 255, 0.25)"
            >
              <div className="bg-[#111318] border border-white/10 rounded-2xl p-6 sm:p-8 backdrop-blur-xl">
                {/* ID Header */}
                <div className="flex items-center justify-between border-b border-white/10 pb-4 mb-6">
                  <div className="flex items-center gap-2">
                    <span className="w-3 h-3 rounded-full bg-red-500/80 inline-block animate-pulse" />
                    <span className="text-xs font-mono uppercase tracking-widest text-zinc-400">DEV IDENTITY // VERIFIED</span>
                  </div>
                  <span className="font-mono text-xs text-blue-400 bg-blue-500/10 px-2 py-0.5 rounded border border-blue-500/20">
                    URN: e26b07f0717
                  </span>
                </div>

                {/* Avatar Visual Showcase */}
                <div className="relative aspect-square rounded-xl overflow-hidden mb-6 bg-gradient-to-br from-zinc-900 via-[#151922] to-black border border-white/10 flex items-center justify-center group-hover:border-blue-500/40 transition-colors">
                  <div className="absolute inset-0 bg-[radial-gradient(#38bdf8_1px,transparent_1px)] [background-size:16px_16px] opacity-20" />
                  
                  {/* Cyber Anime Developer Visual */}
                  <div className="relative z-10 flex flex-col items-center text-center p-6">
                    <div className="w-28 h-28 rounded-2xl bg-gradient-to-tr from-blue-600 via-sky-400 to-indigo-600 p-[2px] shadow-xl shadow-blue-500/20 mb-4">
                      <div className="w-full h-full rounded-2xl bg-[#0b0d13] flex items-center justify-center overflow-hidden">
                        <Terminal className="w-14 h-14 text-blue-400 group-hover:scale-110 transition-transform duration-300" />
                      </div>
                    </div>
                    <h3 className="text-xl font-bold text-white tracking-wide">HONEY KUMAR</h3>
                    <p className="text-xs font-mono text-blue-400 mt-1">@honeysayswork-oss</p>
                    <p className="text-xs text-zinc-400 mt-2 flex items-center gap-1.5">
                      <GraduationCap className="w-3.5 h-3.5 text-blue-400" />
                      NST ADYPU · CSE (AI & Systems)
                    </p>
                  </div>

                  {/* Corner Accent Triangles */}
                  <div className="absolute top-2 left-2 w-2 h-2 border-t-2 border-l-2 border-blue-400" />
                  <div className="absolute top-2 right-2 w-2 h-2 border-t-2 border-r-2 border-blue-400" />
                  <div className="absolute bottom-2 left-2 w-2 h-2 border-b-2 border-l-2 border-blue-400" />
                  <div className="absolute bottom-2 right-2 w-2 h-2 border-b-2 border-r-2 border-blue-400" />
                </div>

                {/* Key Status List */}
                <div className="grid grid-cols-2 gap-3 pt-2">
                  <div className="p-3 rounded-lg bg-black/40 border border-white/5">
                    <div className="text-xs text-zinc-400 font-mono">LOCATION</div>
                    <div className="text-sm font-semibold text-white mt-0.5">Pune, India</div>
                  </div>
                  <div className="p-3 rounded-lg bg-black/40 border border-white/5">
                    <div className="text-xs text-zinc-400 font-mono">STATUS</div>
                    <div className="text-sm font-semibold text-emerald-400 mt-0.5 flex items-center gap-1.5">
                      <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping inline-block" />
                      Open for Work
                    </div>
                  </div>
                </div>

              </div>
            </TiltCard>
          </motion.div>

          {/* Right Column: Bio, Philosophy & Resume CTA */}
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="lg:col-span-7 space-y-6"
          >
            <div>
              <h3 className="text-2xl sm:text-3xl font-bold text-white mb-4">
                A Little About Me
              </h3>
              <p className="text-zinc-300 leading-relaxed text-base sm:text-lg">
                Hey! I'm <strong className="text-white font-semibold">Honey Kumar</strong>, a passionate software developer and systems enthusiast currently pursuing Computer Science & Artificial Intelligence at <strong className="text-blue-300">NST ADYPU</strong> (Newton School of Technology).
              </p>
              <p className="text-zinc-400 leading-relaxed mt-4">
                I thrive at the intersection of algorithmic rigor, low-level optimization, and reactive UI architecture. Whether locking down formal contract specifications across data structures, benchmarking complexity invariants, or crafting sleek web experiences, I focus on building software that is mathematically sound, maintainable, and delightful to interact with.
              </p>
            </div>

            {/* Highlights Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              {highlights.map((h, idx) => (
                <div 
                  key={idx}
                  onMouseEnter={() => sound.playHover()}
                  className="p-4 rounded-xl bg-[#111318]/70 border border-white/5 hover:border-blue-500/30 transition-all hover:-translate-y-1 cursor-pointer"
                >
                  <h4 className="text-sm font-semibold text-white flex items-center gap-2 mb-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-blue-400" />
                    {h.title}
                  </h4>
                  <p className="text-xs text-zinc-400 leading-normal">
                    {h.desc}
                  </p>
                </div>
              ))}
            </div>

            {/* Quick Metrics Bar */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-4">
              {stats.map((stat, i) => {
                const IconComponent = stat.icon;
                return (
                  <div 
                    key={i} 
                    onMouseEnter={() => sound.playHover()}
                    className="p-3.5 rounded-xl bg-zinc-900/60 border border-white/5 text-center hover:border-blue-500/30 transition-colors cursor-pointer"
                  >
                    <IconComponent className={`w-5 h-5 mx-auto mb-1 ${stat.color}`} />
                    <div className="text-lg font-bold text-white font-mono">{stat.value}</div>
                    <div className="text-[11px] text-zinc-400 mt-0.5">{stat.label}</div>
                  </div>
                );
              })}
            </div>

            {/* Action CTAs */}
            <div className="pt-4 flex flex-wrap items-center gap-4">
              <button
                onClick={() => {
                  sound.playWarp();
                  onOpenResume();
                }}
                onMouseEnter={() => sound.playHover()}
                className="inline-flex items-center gap-2.5 px-6 py-3 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white font-medium shadow-lg shadow-blue-500/25 transition-all transform hover:-translate-y-0.5 active:translate-y-0 cursor-pointer"
              >
                <FileText className="w-4 h-4" />
                <span>View & Print Resume</span>
                <ArrowRight className="w-4 h-4 ml-1 opacity-70 group-hover:opacity-100" />
              </button>

              <a
                href="#sai-contributions"
                onMouseEnter={() => sound.playHover()}
                onClick={() => sound.playClick()}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 hover:border-blue-500/40 text-zinc-300 hover:text-white transition-all cursor-pointer"
              >
                <GitPullRequest className="w-4 h-4 text-blue-400" />
                <span>Explore S&AI Work</span>
              </a>
            </div>

          </motion.div>
        </div>
      </div>
    </section>
  );
};
