import React from 'react';
import { motion } from 'framer-motion';
import { ArrowDown, Code2, Sparkles, GitPullRequest, CheckCircle2, ChevronRight, Terminal, Award, Cpu, ArrowUpRight } from 'lucide-react';
import { CyberTerminal } from './CyberTerminal';
import { sound } from '../utils/audio';

export const Hero: React.FC = () => {
  return (
    <section id="hero" className="relative min-h-screen flex flex-col justify-between pt-20 pb-12 bg-[#000000] text-white overflow-hidden">
      
      {/* Top Hairline Rule (Exact withhoney.com Style) */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full pt-4">
        <div className="flex items-center justify-between py-2 border-b border-white/10 text-xs font-mono text-[#6B6B6B]">
          <span>[ 01 / 07 ]</span>
          <span className="uppercase tracking-widest text-[#A8A8A8]">IDENTITY // HONEY KUMAR</span>
        </div>
      </div>

      {/* Main Center Stage */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full my-auto py-10 flex flex-col items-center text-center relative z-10">
        
        {/* Central 3D Honeycomb Liquid Core Sculpture (Exact withhoney.com Aesthetic) */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="relative mb-6 select-none"
        >
          {/* Glowing Ambient Behind Center */}
          <div className="absolute inset-0 bg-[#FF4C24]/15 blur-3xl rounded-full scale-125 pointer-events-none" />

          {/* Cyber Honeycomb Hexagon Matrix */}
          <div className="relative w-44 h-44 sm:w-56 sm:h-56 mx-auto flex items-center justify-center">
            <svg viewBox="0 0 200 200" className="w-full h-full filter drop-shadow-[0_15px_30px_rgba(0,0,0,0.9)]">
              {/* Outer Glowing Hexagon */}
              <polygon 
                points="100,10 180,55 180,145 100,190 20,145 20,55" 
                fill="#0D0D0D" 
                stroke="#FF4C24" 
                strokeWidth="2"
                strokeOpacity="0.6"
              />
              
              {/* Inner Mesh Cells */}
              <polygon points="100,30 160,65 160,135 100,170 40,135 40,65" fill="#151515" stroke="rgba(255,255,255,0.1)" strokeWidth="1" />
              <polygon points="100,50 140,73 140,127 100,150 60,127 60,73" fill="#1C1C1C" stroke="#F44849" strokeWidth="1.5" strokeOpacity="0.8" />
              <circle cx="100" cy="100" r="18" fill="#FF4C24" className="animate-pulse" />
              <circle cx="100" cy="100" r="8" fill="#FFFFFF" />

              {/* Liquid Drip Highlight */}
              <line x1="100" y1="0" x2="100" y2="10" stroke="#FF4C24" strokeWidth="3" strokeLinecap="round" />
            </svg>
          </div>
        </motion.div>

        {/* Monumental Two-Tone Headline (Exact withhoney.com Style) */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="text-4xl sm:text-6xl md:text-8xl font-black tracking-tighter leading-[0.92] max-w-5xl font-sans uppercase"
        >
          <span className="text-[#F4F1EE]">Ship like a startup </span>
          <span className="text-[#555555]">even with zero tolerance for bugs.</span>
        </motion.h1>

        {/* Monospace Metadata Badges */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-6 flex flex-wrap items-center justify-center gap-3 text-xs font-mono text-[#A8A8A8]"
        >
          <span className="px-3 py-1 rounded-full bg-[#151515] border border-white/10 text-[#F4F1EE]">
            HONEY KUMAR
          </span>
          <span className="text-[#414040]">///</span>
          <span className="px-3 py-1 rounded-full bg-[#151515] border border-white/10 text-[#FF4C24]">
            URN: e26b07f0717
          </span>
          <span className="text-[#414040]">///</span>
          <span className="px-3 py-1 rounded-full bg-[#151515] border border-white/10 text-[#999999]">
            NST ADYPU · CSE (AI &amp; SYSTEMS)
          </span>
        </motion.div>

        {/* Action Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="mt-8 flex flex-wrap items-center justify-center gap-4"
        >
          <a
            href="#projects"
            onMouseEnter={() => sound.playHover()}
            onClick={() => sound.playClick()}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#F44849] hover:bg-[#FF4C24] text-black font-mono font-bold text-xs uppercase tracking-wider transition-all shadow-lg shadow-[#F44849]/25 cursor-pointer"
          >
            <span>DISCOVER BUILDS (KILARI / PULSAR / TRIPMATE)</span>
            <ArrowUpRight className="w-4 h-4" />
          </a>

          <a
            href="#sai-contributions"
            onMouseEnter={() => sound.playHover()}
            onClick={() => sound.playClick()}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#151515] hover:bg-[#1E1E1E] border border-white/15 text-[#F4F1EE] font-mono text-xs uppercase tracking-wider transition-all cursor-pointer"
          >
            <GitPullRequest className="w-3.5 h-3.5 text-[#FF4C24]" />
            <span>10 S&amp;AI PRs (10 MARKS)</span>
          </a>
        </motion.div>

        {/* Interactive Cyber Shell (Compact) */}
        <div className="w-full max-w-3xl mt-12 text-left">
          <CyberTerminal />
        </div>

      </div>

      {/* Bottom Client / Ecosystem Ticker (Exact withhoney.com Style) */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full border-t border-white/10 pt-4 pb-2">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-[#6B6B6B]">
          <span className="uppercase tracking-widest text-[#888888]">PARTNERS IN CRIME &amp; PROTOCOLS</span>
          
          <div className="flex flex-wrap items-center gap-6 text-[#A8A8A8] text-[11px]">
            <span>S-AI PROJECTS</span>
            <span className="text-[#333333]">/</span>
            <span>NST ADYPU</span>
            <span className="text-[#333333]">/</span>
            <span>NEXT.JS</span>
            <span className="text-[#333333]">/</span>
            <span>GROQ API</span>
            <span className="text-[#333333]">/</span>
            <span>SUPABASE</span>
            <span className="text-[#333333]">/</span>
            <span>C++17</span>
            <span className="text-[#333333]">/</span>
            <span>DOCKER</span>
          </div>
        </div>
      </div>

    </section>
  );
};
