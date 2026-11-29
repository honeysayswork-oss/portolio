import React from 'react';
import { motion } from 'framer-motion';
import { 
  Code2, 
  Terminal, 
  FileCode, 
  Cpu, 
  Layout, 
  Layers, 
  Palette, 
  Sparkles, 
  Server, 
  Network, 
  GitBranch, 
  Box, 
  Wrench, 
  Monitor, 
  TerminalSquare 
} from 'lucide-react';
import { skillCategories } from '../data/skills';
import { TiltCard } from './TiltCard';
import { sound } from '../utils/audio';

const iconMap: Record<string, React.ElementType> = {
  Code2,
  Terminal,
  FileCode,
  Cpu,
  Layout,
  Layers,
  Palette,
  Sparkles,
  Server,
  Network,
  GitBranch,
  Box,
  Wrench,
  Monitor,
  TerminalSquare
};

export const Skills: React.FC = () => {
  return (
    <section id="skills" className="py-24 bg-[#08090C] relative overflow-hidden">
      {/* Background Accent Gradients */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-blue-600/5 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-xs font-mono tracking-widest uppercase mb-3">
            <Sparkles className="w-3.5 h-3.5" />
            02 // Technical Capabilities
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-white">
            TECHNICAL <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-sky-300 to-indigo-400">SKILLS</span>
          </h2>
          <p className="mt-3 text-zinc-400 text-base sm:text-lg">
            A battle-tested toolkit spanning low-level algorithms, contract-based verification, and modern frontend design.
          </p>
        </div>

        {/* 3 Categories Grid with 3D Holographic Tilt Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {skillCategories.map((category, catIdx) => (
            <TiltCard
              key={category.title}
              className="group p-[1px] bg-gradient-to-b from-white/10 via-white/5 to-transparent hover:from-blue-500/40 hover:via-indigo-500/20 hover:to-transparent"
              glowColor="rgba(112, 165, 255, 0.15)"
            >
              <div className="h-full bg-[#111318]/90 backdrop-blur-xl rounded-2xl p-6 sm:p-8 flex flex-col justify-between border border-white/5">
                
                <div>
                  {/* Category Title & Badge */}
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-xs font-mono text-blue-400 tracking-wider uppercase">
                      CAT 0{catIdx + 1}
                    </span>
                    <span className="w-2 h-2 rounded-full bg-blue-500/40 group-hover:bg-blue-400 transition-colors" />
                  </div>

                  <h3 className="text-xl font-bold text-white mb-2 group-hover:text-blue-300 transition-colors">
                    {category.title}
                  </h3>
                  <p className="text-xs text-zinc-400 leading-relaxed mb-6">
                    {category.description}
                  </p>

                  {/* Skills List */}
                  <div className="space-y-3">
                    {category.skills.map((skill, sIdx) => {
                      const IconComponent = iconMap[skill.icon] || Code2;
                      return (
                        <div
                          key={sIdx}
                          onMouseEnter={() => sound.playHover()}
                          className="flex items-center justify-between p-3 rounded-xl bg-black/30 border border-white/5 hover:border-blue-500/40 hover:bg-white/[0.04] transition-all group/item cursor-pointer"
                        >
                          <div className="flex items-center gap-3">
                            <div className="w-8 h-8 rounded-lg bg-blue-500/10 border border-blue-500/20 flex items-center justify-center text-blue-400 group-hover/item:scale-110 transition-transform">
                              <IconComponent className="w-4 h-4" />
                            </div>
                            <span className="text-sm font-medium text-zinc-200 group-hover/item:text-white">
                              {skill.name}
                            </span>
                          </div>

                          <span className={`text-[11px] font-mono px-2 py-0.5 rounded-full border ${
                            skill.level === 'Expert' 
                              ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20' 
                              : skill.level === 'Advanced'
                              ? 'bg-blue-500/10 text-blue-400 border-blue-500/20'
                              : 'bg-purple-500/10 text-purple-400 border-purple-500/20'
                          }`}>
                            {skill.level}
                          </span>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Bottom Japanese Aesthetic Detail */}
                <div className="mt-8 pt-4 border-t border-white/5 flex items-center justify-between text-[11px] font-mono text-zinc-500">
                  <span>SYSTEM // ACTIVE</span>
                  <span>VERIFIED // 2026</span>
                </div>

              </div>
            </TiltCard>
          ))}
        </div>

      </div>
    </section>
  );
};
