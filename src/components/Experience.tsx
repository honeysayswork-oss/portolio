import React from 'react';
import { motion } from 'framer-motion';
import { 
  Sparkles, 
  Calendar, 
  Building2, 
  CheckCircle2, 
  Award, 
  GitPullRequest, 
  GraduationCap 
} from 'lucide-react';
import { milestones } from '../data/experience';

export const Experience: React.FC = () => {
  return (
    <section id="experience" className="py-24 bg-[#0a0c10] relative overflow-hidden">
      {/* Background Japanese Watermark & Lighting */}
      <div className="absolute top-1/3 left-5 text-[11rem] font-bold text-white/[0.015] select-none pointer-events-none font-mono">
        経歴実績
      </div>
      <div className="absolute right-0 bottom-10 w-96 h-96 bg-blue-600/10 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-xs font-mono tracking-widest uppercase mb-3">
            <Sparkles className="w-3.5 h-3.5" />
            04 // Journey & Achievements
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-white">
            EXPERIENCE & <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-sky-300 to-indigo-400">MILESTONES</span>
          </h2>
          <p className="mt-3 text-zinc-400 text-base sm:text-lg">
            A chronological timeline of academic rigor, open-source engineering, and community collaboration.
          </p>
        </div>

        {/* Timeline Container */}
        <div className="relative max-w-4xl mx-auto">
          {/* Vertical Glowing Line */}
          <div className="absolute left-4 sm:left-1/2 top-4 bottom-4 -translate-x-1/2 w-[2px] bg-gradient-to-b from-blue-500 via-indigo-500 to-transparent opacity-30" />

          <div className="space-y-12">
            {milestones.map((milestone, idx) => {
              const isEven = idx % 2 === 0;

              return (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: idx * 0.15 }}
                  className={`relative flex flex-col sm:flex-row items-start ${
                    isEven ? 'sm:flex-row-reverse' : ''
                  } gap-8`}
                >
                  {/* Timeline Center Node */}
                  <div className="absolute left-4 sm:left-1/2 -translate-x-1/2 top-6 w-8 h-8 rounded-full bg-[#111318] border-2 border-blue-400 flex items-center justify-center shadow-lg shadow-blue-500/30 z-20">
                    <span className="w-2.5 h-2.5 rounded-full bg-blue-400 animate-pulse" />
                  </div>

                  {/* Spacer for Alternate Sides on Desktop */}
                  <div className="hidden sm:block sm:w-1/2" />

                  {/* Milestone Card */}
                  <div className="w-full sm:w-1/2 pl-12 sm:pl-0 sm:px-6">
                    <div className="group relative rounded-2xl p-[1px] bg-gradient-to-b from-white/10 via-white/5 to-transparent hover:from-blue-500/40 hover:via-indigo-500/20 hover:to-transparent transition-all duration-300">
                      <div className="bg-[#111318] rounded-2xl p-6 sm:p-7 border border-white/5 shadow-xl">
                        
                        {/* Header: Year & Org */}
                        <div className="flex items-center justify-between gap-2 mb-3">
                          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 font-mono text-xs font-semibold">
                            <Calendar className="w-3.5 h-3.5" />
                            {milestone.year}
                          </span>
                          <span className="text-xs font-mono text-zinc-400">
                            {milestone.organization}
                          </span>
                        </div>

                        {/* Title & Role */}
                        <h3 className="text-xl font-bold text-white group-hover:text-blue-300 transition-colors">
                          {milestone.title}
                        </h3>
                        <p className="text-sm font-medium text-zinc-300 mb-3">
                          {milestone.role}
                        </p>

                        {/* Description */}
                        <p className="text-xs text-zinc-400 leading-relaxed mb-4">
                          {milestone.description}
                        </p>

                        {/* Key Achievements Bullet Points */}
                        <div className="space-y-2 mb-4 border-t border-white/5 pt-3">
                          {milestone.achievements.map((ach, aIdx) => (
                            <div key={aIdx} className="flex items-start gap-2 text-xs text-zinc-300">
                              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 mt-0.5 shrink-0" />
                              <span className="leading-snug">{ach}</span>
                            </div>
                          ))}
                        </div>

                        {/* Tags */}
                        <div className="flex flex-wrap gap-1.5">
                          {milestone.tags.map(t => (
                            <span 
                              key={t}
                              className="text-[10px] font-mono px-2 py-0.5 rounded bg-white/5 text-zinc-400 border border-white/5"
                            >
                              {t}
                            </span>
                          ))}
                        </div>

                      </div>
                    </div>
                  </div>

                </motion.div>
              );
            })}
          </div>
        </div>

      </div>
    </section>
  );
};
