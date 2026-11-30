import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowDown, Code2, Sparkles, GitPullRequest, CheckCircle2, ChevronRight, Terminal, Award, Cpu, ArrowUpRight, Flame, Droplets } from 'lucide-react';
import { CyberTerminal } from './CyberTerminal';
import { LiquidHoneyCanvas } from './LiquidHoneyCanvas';
import { TopDripBar } from './TopDripBar';
import { sound } from '../utils/audio';

export const Hero: React.FC = () => {
  const [activeVisual, setActiveVisual] = useState<'fluid' | 'sculpture'>('fluid');

  return (
    <section id="hero" className="relative min-h-screen flex flex-col justify-between pt-20 pb-12 bg-[#000000] text-white overflow-hidden">
      
      {/* Top Hairline Rule (Exact withhoney.com Style) */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full pt-4">
        <div className="flex items-center justify-between py-2 border-b border-white/10 text-xs font-mono text-[#6B6B6B]">
          <span>[ 01 / 07 ]</span>
          <span className="uppercase tracking-widest text-[#A8A8A8]">IDENTITY // HONEY KUMAR</span>
        </div>
      </div>

      {/* Viscous Liquid Stalactite Hanging Drip Bar */}
      <TopDripBar />

      {/* Main Center Stage */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full my-auto py-8 flex flex-col items-center text-center relative z-10">
        
        {/* Central Kinetic Animation Stage */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="relative mb-6 select-none flex flex-col items-center w-full max-w-xl"
        >
          {/* Mode Selector Pill */}
          <div className="flex items-center gap-2 mb-4 p-1 rounded-full bg-[#111111] border border-white/10 text-[11px] font-mono">
            <button
              onClick={() => {
                sound.playClick();
                setActiveVisual('fluid');
              }}
              className={`px-3 py-1 rounded-full flex items-center gap-1.5 transition-all ${
                activeVisual === 'fluid'
                  ? 'bg-[#FF4C24] text-black font-bold shadow-md shadow-[#FF4C24]/30'
                  : 'text-[#888888] hover:text-white'
              }`}
            >
              <Droplets className="w-3.5 h-3.5" />
              <span>3D LIQUID HONEYCOMB ENGINE</span>
            </button>
            <button
              onClick={() => {
                sound.playClick();
                setActiveVisual('sculpture');
              }}
              className={`px-3 py-1 rounded-full flex items-center gap-1.5 transition-all ${
                activeVisual === 'sculpture'
                  ? 'bg-[#FF4C24] text-black font-bold shadow-md shadow-[#FF4C24]/30'
                  : 'text-[#888888] hover:text-white'
              }`}
            >
              <Flame className="w-3.5 h-3.5" />
              <span>CHROME 3D AVATAR</span>
            </button>
          </div>

          {/* Dynamic Visual Display Container */}
          {activeVisual === 'fluid' ? (
            <LiquidHoneyCanvas />
          ) : (
            <div className="relative w-72 h-72 sm:w-80 sm:h-80 mx-auto flex items-center justify-center rounded-2xl bg-black/60 border border-[#FF4C24]/30 backdrop-blur-md overflow-hidden p-6 shadow-2xl shadow-[#FF4C24]/20">
              {/* Glowing ambient radial glow */}
              <div className="absolute inset-0 bg-[#FF4C24]/20 blur-3xl rounded-full" />
              
              {/* 3D Chrome Avatar GIF (Direct from withhoney.com) */}
              <img
                src="/assets/honey-avatar.gif"
                alt="Honey Kumar 3D Kinetic Avatar"
                className="relative z-10 w-48 h-48 sm:w-56 sm:h-56 object-contain filter drop-shadow-[0_20px_35px_rgba(255,76,36,0.45)]"
              />

              {/* Holographic scanner line */}
              <div className="absolute inset-x-0 h-[2px] bg-gradient-to-r from-transparent via-[#FF4C24] to-transparent animate-pulse pointer-events-none top-1/2" />

              {/* Corner HUD Markers */}
              <div className="absolute top-2 left-2 text-[9px] font-mono text-[#FF4C24]">
                SCANNER // CHROME_CORE
              </div>
              <div className="absolute bottom-2 right-2 text-[9px] font-mono text-[#A8A8A8]">
                ORIGIN // WITHHONEY_3D
              </div>
            </div>
          )}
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
