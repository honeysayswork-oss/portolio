import React from 'react';
import { motion } from 'framer-motion';
import { ArrowDown, Code2, Sparkles, GitPullRequest, CheckCircle2, ChevronRight, Terminal, Award, Cpu } from 'lucide-react';
import { TiltCard } from './TiltCard';
import { CyberTerminal } from './CyberTerminal';
import { sound } from '../utils/audio';

export const Hero: React.FC = () => {
  return (
    <section id="hero" className="relative min-h-screen flex flex-col justify-center pt-28 pb-16 overflow-hidden">
      {/* Background ambient glows & typography */}
      <div className="absolute inset-0 pointer-events-none bg-cyber-radial" />
      
      {/* Massive Background Brand Typography */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none select-none z-0 opacity-[0.03] text-[16vw] font-black tracking-tighter text-white whitespace-nowrap">
        HONEY KUMAR
      </div>

      {/* Floating Ambient Orbs */}
      <div className="absolute top-1/4 left-10 w-80 h-80 rounded-full bg-electric/15 blur-[130px] pointer-events-none animate-pulse-slow" />
      <div className="absolute bottom-1/4 right-10 w-96 h-96 rounded-full bg-cyberCyan/15 blur-[160px] pointer-events-none animate-pulse-slow" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full z-10">
        
        {/* Main Grid: Headline & Interactive 3D Avatar */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center mb-16">
          
          {/* Left Column: Headline & Intro */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            className="lg:col-span-7 flex flex-col items-start"
          >
            {/* Pre-title badge */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#111318]/90 border border-white/10 text-xs font-mono text-cyberCyan mb-6 shadow-sm">
              <span className="w-2 h-2 rounded-full bg-neonGreen animate-ping" />
              <span>HELLO, WORLD. I'M</span>
            </div>

            {/* Main Name */}
            <h1 className="text-4xl sm:text-6xl md:text-7xl font-bold tracking-tight text-white mb-4 leading-none">
              Honey <span className="bg-gradient-to-r from-electric via-cyberCyan to-white bg-clip-text text-transparent">Kumar</span>
            </h1>

            {/* Professional Subtitle */}
            <div className="flex flex-wrap items-center gap-2 text-sm sm:text-base font-mono text-zinc-300 mb-6">
              <span className="text-electric font-semibold">Software Developer</span>
              <span className="text-zinc-600">|</span>
              <span>Open Source Contributor</span>
              <span className="text-zinc-600">|</span>
              <span className="text-cyberCyan font-semibold">Systems & AI Enthusiast</span>
              <span className="text-zinc-600">|</span>
              <span>Problem Solver</span>
            </div>

            {/* Bio Description */}
            <p className="text-base sm:text-lg text-zinc-400 max-w-2xl leading-relaxed mb-8">
              I engineer high-performance software, mathematically rigorous algorithms, and futuristic digital experiences. 
              Specializing in invariant contracts, C++ systems programming, and verified open-source architecture at <strong className="text-white">NST ADYPU</strong>.
            </p>

            {/* CTA Action Buttons */}
            <div className="flex flex-wrap items-center gap-4 w-full sm:w-auto mb-10">
              <a
                href="#sai-contributions"
                onMouseEnter={() => sound.playHover()}
                onClick={() => sound.playClick()}
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-gradient-to-r from-electric via-sky-400 to-cyberCyan text-midnight font-bold text-sm tracking-wide shadow-[0_0_25px_rgba(0,229,255,0.35)] hover:shadow-[0_0_35px_rgba(112,165,255,0.6)] hover:scale-105 active:scale-95 transition-all cursor-pointer"
              >
                <GitPullRequest className="w-4 h-4" />
                <span>Explore S&AI Work (10 PRs)</span>
                <ChevronRight className="w-4 h-4" />
              </a>

              <a
                href="#contact"
                onMouseEnter={() => sound.playHover()}
                onClick={() => sound.playClick()}
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 hover:border-cyberCyan/40 text-white hover:text-cyberCyan font-medium text-sm active:scale-95 transition-all cursor-pointer"
              >
                <span>Let's Connect</span>
              </a>
            </div>

            {/* Quick Metrics Bar */}
            <div className="grid grid-cols-3 gap-4 sm:gap-6 pt-6 border-t border-white/10 w-full max-w-lg">
              <div>
                <div className="text-2xl sm:text-3xl font-mono font-bold text-white flex items-center gap-1.5">
                  <span className="text-cyberCyan">10/10</span>
                </div>
                <p className="text-xs text-zinc-400 font-sans mt-0.5">S&AI Merged PRs</p>
              </div>
              <div>
                <div className="text-2xl sm:text-3xl font-mono font-bold text-white">
                  <span className="text-electric">270+</span>
                </div>
                <p className="text-xs text-zinc-400 font-sans mt-0.5">Tested Assertions</p>
              </div>
              <div>
                <div className="text-2xl sm:text-3xl font-mono font-bold text-neonGreen flex items-center gap-1">
                  100%
                </div>
                <p className="text-xs text-zinc-400 font-sans mt-0.5">Passing Checks</p>
              </div>
            </div>
          </motion.div>

          {/* Right Column: 3D Tilt Cyber ID & Terminal Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="lg:col-span-5 flex justify-center"
          >
            <TiltCard 
              className="w-full max-w-md aspect-[4/5] p-1 bg-gradient-to-b from-electric/40 via-cyberCyan/20 to-transparent shadow-[0_0_50px_rgba(112,165,255,0.25)]"
              glowColor="rgba(0, 229, 255, 0.25)"
            >
              <div className="w-full h-full rounded-[20px] bg-[#111318]/95 border border-white/10 overflow-hidden relative flex flex-col backdrop-blur-xl">
                
                {/* Header Terminal Bar */}
                <div className="px-4 py-3 bg-[#161a24]/90 border-b border-white/10 flex items-center justify-between select-none">
                  <div className="flex items-center gap-2">
                    <span className="w-3 h-3 rounded-full bg-red-500/80" />
                    <span className="w-3 h-3 rounded-full bg-yellow-500/80" />
                    <span className="w-3 h-3 rounded-full bg-green-500/80" />
                  </div>
                  <span className="text-[11px] font-mono text-zinc-400 flex items-center gap-1">
                    <Terminal className="w-3 h-3 text-cyberCyan" /> honey@nst-adypu: ~
                  </span>
                  <span className="text-[10px] font-mono text-neonGreen bg-neonGreen/10 px-2 py-0.5 rounded border border-neonGreen/20">
                    URN: e26b07f0717
                  </span>
                </div>

                {/* Character Illustration Visual */}
                <div className="relative flex-1 bg-gradient-to-b from-[#111318] via-[#08090C] to-[#08090C] flex items-center justify-center p-6 overflow-hidden">
                  {/* Background Grid */}
                  <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]" />
                  
                  {/* Glowing Center Ring */}
                  <div className="absolute w-56 h-56 rounded-full border border-electric/30 animate-pulse-slow shadow-[0_0_40px_rgba(112,165,255,0.3)]" />

                  {/* Developer Avatar Silhouette with Cyber Glow */}
                  <div className="relative z-10 flex flex-col items-center text-center">
                    <div className="w-32 h-32 rounded-2xl bg-gradient-to-tr from-electric via-cyberCyan to-purple-600 p-0.5 shadow-2xl mb-4 group hover:rotate-2 transition-transform">
                      <div className="w-full h-full rounded-2xl bg-[#0b0d13] overflow-hidden flex items-center justify-center relative">
                        <img
                          src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=600&auto=format&fit=crop"
                          alt="Honey Kumar Avatar"
                          className="w-full h-full object-cover filter contrast-125 brightness-90 hover:scale-110 transition-transform duration-500"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-[#08090C]/90 via-transparent to-transparent" />
                        <div className="absolute bottom-2 text-xs font-mono font-bold text-white tracking-wider">
                          HONEY
                        </div>
                      </div>
                    </div>

                    {/* Terminal Status Output */}
                    <div className="w-full text-left font-mono text-xs space-y-1.5 p-3 rounded-xl bg-black/80 border border-white/10 text-zinc-300">
                      <p className="text-zinc-500">$ git status</p>
                      <p className="text-cyberCyan">On branch: student/e26b07f0717/*</p>
                      <p className="text-neonGreen">✓ 10/10 Course PRs Merged/Open</p>
                      <p className="text-electric">✓ CMake & Python Checkers: PASS</p>
                    </div>
                  </div>

                  {/* Floating Tech Badges */}
                  <motion.div
                    animate={{ y: [0, -8, 0] }}
                    transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                    className="absolute top-6 right-6 px-3 py-1.5 rounded-lg bg-[#111318]/90 border border-electric/40 text-[11px] font-mono text-electric shadow-lg flex items-center gap-1.5"
                  >
                    <Code2 className="w-3.5 h-3.5 text-cyberCyan" /> C++17
                  </motion.div>

                  <motion.div
                    animate={{ y: [0, 8, 0] }}
                    transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
                    className="absolute bottom-8 left-6 px-3 py-1.5 rounded-lg bg-[#111318]/90 border border-neonGreen/40 text-[11px] font-mono text-neonGreen shadow-lg flex items-center gap-1.5"
                  >
                    <CheckCircle2 className="w-3.5 h-3.5 text-neonGreen" /> S&AI Verified
                  </motion.div>
                </div>

              </div>
            </TiltCard>
          </motion.div>
        </div>

        {/* Interactive Shell Component directly in Hero Cockpit */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="w-full"
        >
          <div className="mb-3 flex items-center justify-between text-xs font-mono text-zinc-400">
            <div className="flex items-center gap-2">
              <Sparkles className="w-3.5 h-3.5 text-blue-400" />
              <span>INTERACTIVE SYSTEM SHELL // TYPE OR CLICK COMMANDS</span>
            </div>
            <span className="text-[11px] text-zinc-500">TRY: `prs`, `whoami`, `fetch R22-T001`</span>
          </div>
          <CyberTerminal />
        </motion.div>

      </div>

      {/* Scroll Down Indicator */}
      <motion.div
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="mt-12 flex flex-col items-center gap-2 text-zinc-500 text-xs font-mono"
      >
        <span>SCROLL DOWN</span>
        <ArrowDown className="w-3.5 h-3.5 text-cyberCyan" />
      </motion.div>
    </section>
  );
};
