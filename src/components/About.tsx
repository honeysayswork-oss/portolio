import React from 'react';
import { motion } from 'framer-motion';
import { FileText, ArrowRight, ArrowUpRight, Cpu, CheckCircle2, GitPullRequest, Award } from 'lucide-react';
import { sound } from '../utils/audio';

interface AboutProps {
  onOpenResume: () => void;
}

export const About: React.FC<AboutProps> = ({ onOpenResume }) => {
  return (
    <section id="about" className="py-24 bg-[#000000] text-white relative overflow-hidden border-t border-white/10">
      
      {/* Top Numbered Header Rule (Exact withhoney.com Style) */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-16">
        <div className="flex items-center justify-between py-2 border-b border-white/10 text-xs font-mono text-[#6B6B6B]">
          <span>[ 02 / 07 ]</span>
          <span className="uppercase tracking-widest text-[#F4F1EE]">ABOUT // METHODOLOGY</span>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Top Pill Badge */}
        <div className="mb-8">
          <span className="inline-block px-3 py-1 rounded-full bg-[#F44849]/10 text-[#F44849] font-mono text-xs uppercase tracking-widest border border-[#F44849]/30">
            ABOUT HONEY
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Column: Big Editorial Statement & Outlined Button */}
          <div className="lg:col-span-7 space-y-8">
            <h2 className="text-3xl sm:text-5xl md:text-6xl font-bold tracking-tight text-[#F4F1EE] leading-[1.08] font-sans">
              Honey is a hyper-nimble software developer and systems engineer at NST ADYPU.
            </h2>

            <p className="text-base sm:text-lg text-[#999999] leading-relaxed max-w-2xl">
              We don't build sluggish templates or write unverified happy paths. We lock down formal mathematical invariants across foundational data structures, profile empirical Big-O bounds with high-resolution test harnesses, and architect full-stack digital products like Kilari, Pulsar AI, and Tripmate.
            </p>

            <div className="pt-2">
              <button
                onClick={() => {
                  sound.playWarp();
                  onOpenResume();
                }}
                onMouseEnter={() => sound.playHover()}
                className="inline-flex items-center gap-3 px-6 py-3 rounded-xl border border-white/20 hover:border-[#F44849] text-[#F4F1EE] hover:text-[#F44849] font-mono text-xs uppercase tracking-wider transition-all cursor-pointer group"
              >
                <span>ESCAPE VELOCITY (VIEW RESUME)</span>
                <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </button>
            </div>
          </div>

          {/* Right Column: High-Craft Technical Card with 4 Corner Reticles */}
          <div className="lg:col-span-5">
            <div className="relative rounded-2xl bg-[#111111] border border-white/10 p-7 sm:p-8 shadow-2xl">
              {/* 4 Corner Reticles in Vermilion */}
              <span className="absolute top-2.5 left-2.5 text-[#FF4C24] font-mono text-xs">┌</span>
              <span className="absolute top-2.5 right-2.5 text-[#FF4C24] font-mono text-xs">┐</span>
              <span className="absolute bottom-2.5 left-2.5 text-[#FF4C24] font-mono text-xs">└</span>
              <span className="absolute bottom-2.5 right-2.5 text-[#FF4C24] font-mono text-xs">┘</span>

              <div className="flex items-center justify-between border-b border-white/10 pb-4 mb-6 text-xs font-mono">
                <span className="text-[#FF4C24] uppercase tracking-wider">DEV TELEMETRY</span>
                <span className="text-[#6B6B6B]">URN: e26b07f0717</span>
              </div>

              <div className="space-y-4">
                <div className="p-3.5 rounded-xl bg-black/60 border border-white/5">
                  <div className="text-[11px] font-mono text-[#6B6B6B] uppercase">ACADEMIC FOUNDATION</div>
                  <div className="text-sm font-bold text-[#F4F1EE] mt-0.5">Newton School of Technology (NST ADYPU)</div>
                  <div className="text-xs text-[#888888] mt-0.5">B.Tech Computer Science &amp; AI (2025–Present)</div>
                </div>

                <div className="p-3.5 rounded-xl bg-black/60 border border-white/5">
                  <div className="text-[11px] font-mono text-[#6B6B6B] uppercase">S&amp;AI COURSEWORK STATUS</div>
                  <div className="text-sm font-bold text-emerald-400 mt-0.5 flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                    <span>10/10 PRs Merged &amp; Verified (PRs #42 - #51)</span>
                  </div>
                  <div className="text-xs text-[#888888] mt-0.5">Strict Doxygen contracts, Big-O profiling &amp; mutation guard</div>
                </div>

                <div className="p-3.5 rounded-xl bg-black/60 border border-white/5">
                  <div className="text-[11px] font-mono text-[#6B6B6B] uppercase">PRIMARY TECH ECOSYSTEM</div>
                  <div className="text-xs font-mono text-[#CCCCCC] mt-1 space-y-1">
                    <p>• Systems: C++ (C++17/20), Python 3, CMake, Docker</p>
                    <p>• Web &amp; AI: Next.js 16, TypeScript, Supabase, Groq SDK</p>
                  </div>
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-white/10 flex items-center justify-between text-[11px] font-mono text-[#6B6B6B]">
                <span>LOCATION: PUNE, INDIA</span>
                <span className="text-emerald-400">● AVAILABLE FOR WORK</span>
              </div>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
