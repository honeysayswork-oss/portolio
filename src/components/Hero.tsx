import React, { useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import { GitPullRequest, ArrowUpRight } from 'lucide-react';
import { CyberTerminal } from './CyberTerminal';
import { sound } from '../utils/audio';

export const Hero: React.FC = () => {
  const videoRef = useRef<HTMLVideoElement | null>(null);

  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.muted = true;
      videoRef.current.play().catch(() => {
        // Fallback handled by poster
      });
    }
  }, []);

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
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full my-auto py-4 flex flex-col items-center text-center relative z-10">
        
        {/* Exact WithHoney.com 3D Dripping Honeycomb Sculpture Animation */}
        <div className="relative w-full max-w-[360px] sm:max-w-[460px] md:max-w-[510px] aspect-[4/5] -mb-16 sm:-mb-24 md:-mb-32 z-0 select-none pointer-events-none flex items-center justify-center animate-fade-in">
          <video
            ref={videoRef}
            autoPlay
            loop
            muted
            playsInline
            poster="/assets/withhoney-hero-poster.png"
            className="w-full h-full object-contain filter drop-shadow-[0_20px_50px_rgba(0,0,0,0.95)]"
            style={{
              WebkitMaskImage: 'linear-gradient(0deg, rgba(0,0,0,0) 0%, rgba(0, 0, 0, 0.09633) 4%, rgba(0,0,0,1) 17%)',
              maskImage: 'linear-gradient(0deg, rgba(0,0,0,0) 0%, rgba(0, 0, 0, 0.09633) 4%, rgba(0,0,0,1) 17%)',
            }}
          >
            <source src="/assets/withhoney-hero.mp4" type="video/mp4" />
            <source src="/assets/withhoney-hero.webm" type="video/webm" />
            <img 
              src="/assets/withhoney-hero-poster.png" 
              alt="Honey 3D Honeycomb Liquid Sculpture" 
              className="w-full h-full object-contain"
            />
          </video>
        </div>

        {/* Monumental Two-Tone Headline (Exact withhoney.com Style & Typography) */}
        <h1 className="text-4xl sm:text-6xl md:text-8xl lg:text-[104px] font-normal tracking-[-0.05em] leading-[0.92] max-w-6xl font-sans relative z-10 select-none animate-fade-in">
          <span className="bg-gradient-to-tr from-[#7C7C7C] to-[#F4F1EE] bg-clip-text text-transparent">
            Ship like a startup{' '}
          </span>
          <span className="text-[#555555]">
            even with zero tolerance for bugs.
          </span>
        </h1>

        {/* Monospace Metadata Badges */}
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3 text-xs font-mono text-[#A8A8A8] relative z-10 animate-fade-in">
          <span className="px-3.5 py-1.5 rounded-full bg-[#151515] border border-white/10 text-[#F4F1EE]">
            HONEY KUMAR
          </span>
          <span className="text-[#414040]">///</span>
          <span className="px-3.5 py-1.5 rounded-full bg-[#151515] border border-white/10 text-[#FF4C24]">
            URN: e26b07f0717
          </span>
          <span className="text-[#414040]">///</span>
          <span className="px-3.5 py-1.5 rounded-full bg-[#151515] border border-white/10 text-[#999999]">
            NST ADYPU · CSE (AI &amp; SYSTEMS)
          </span>
        </div>

        {/* Action Buttons */}
        <div className="mt-8 flex flex-wrap items-center justify-center gap-4 relative z-10 animate-fade-in">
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
        </div>

        {/* Interactive Cyber Shell (Compact) */}
        <div className="w-full max-w-3xl mt-12 text-left relative z-10">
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

