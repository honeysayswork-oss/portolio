import React, { useState, useRef } from 'react';
import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion';
import { 
  Sparkles, 
  ExternalLink, 
  Github, 
  Layers, 
  Maximize2, 
  X, 
  CheckCircle2, 
  ArrowUpRight,
  Flame,
  Activity,
  Zap,
  Globe
} from 'lucide-react';
import { featuredProjects, Project } from '../data/projects';
import { TiltCard } from './TiltCard';
import { sound } from '../utils/audio';

export const GenieProjects: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  // Framer Motion 3D Perspective Genie Scroll Hook
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  const rotateX = useTransform(scrollYProgress, [0, 0.5, 1], [12, 0, -12]);
  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [0.94, 1, 0.94]);
  const opacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0.6, 1, 1, 0.6]);

  const handleOpenProject = (project: Project) => {
    sound.playWarp();
    setSelectedProject(project);
  };

  return (
    <section 
      id="projects" 
      ref={containerRef}
      className="py-28 bg-[#08090C] relative overflow-hidden [perspective:1200px]"
    >
      {/* Background Japanese Watermark & Glow */}
      <div className="absolute top-1/4 right-5 text-[11rem] font-bold text-white/[0.015] select-none pointer-events-none font-mono">
        傑作作品
      </div>
      <div className="absolute left-1/2 -top-40 -translate-x-1/2 w-[800px] h-[500px] bg-blue-600/10 rounded-full blur-[160px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-xs font-mono tracking-widest uppercase mb-3">
            <Sparkles className="w-3.5 h-3.5" />
            03 // Featured Projects & Products
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-white">
            PRODUCTION <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-sky-300 to-indigo-400">PROJECTS</span>
          </h2>
          <p className="mt-3 text-zinc-400 text-base sm:text-lg">
            Kilari, Pulsar AI, Tripmate & S&AI Systems — built with real architectures, custom logos, and macOS Genie 3D perspective warp.
          </p>
        </div>

        {/* 3D Perspective Warping Container (Genie Scroll) */}
        <motion.div 
          style={{ rotateX, scale, opacity }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 [transform-style:preserve-3d]"
        >
          {featuredProjects.map((project, idx) => (
            <TiltCard
              key={project.id}
              className="group p-[1px] bg-gradient-to-b from-white/15 via-white/5 to-transparent hover:from-blue-500/50 hover:via-indigo-500/30 hover:to-transparent"
              glowColor="rgba(0, 229, 255, 0.2)"
            >
              <div className="h-full bg-[#111318]/90 backdrop-blur-xl rounded-2xl overflow-hidden flex flex-col justify-between border border-white/5 relative">
                
                <div>
                  {/* Card Image Banner */}
                  <div className="relative aspect-[16/10] overflow-hidden bg-zinc-950">
                    <img 
                      src={project.image} 
                      alt={project.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 opacity-80 group-hover:opacity-100"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#111318] via-transparent to-black/50" />

                    {/* Category Tag */}
                    <span className="absolute top-3 left-3 px-2.5 py-1 rounded-lg bg-black/70 backdrop-blur-md border border-white/15 text-xs font-mono text-blue-300 flex items-center gap-1.5">
                      {project.featured && <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping inline-block" />}
                      {project.category}
                    </span>

                    {/* Genie Zoom Button */}
                    <button
                      onClick={() => handleOpenProject(project)}
                      onMouseEnter={() => sound.playHover()}
                      className="absolute top-3 right-3 p-2 rounded-lg bg-black/60 backdrop-blur-md border border-white/10 text-white/80 hover:text-white hover:bg-blue-600/80 transition-all opacity-0 group-hover:opacity-100 cursor-pointer"
                      title="Genie Expand"
                    >
                      <Maximize2 className="w-4 h-4" />
                    </button>

                    {/* Metric pill */}
                    <div className="absolute bottom-3 left-3 flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-black/80 backdrop-blur-md border border-blue-500/30 text-[11px] font-mono text-emerald-400">
                      <Activity className="w-3 h-3 text-emerald-400" />
                      <span>{project.metrics}</span>
                    </div>

                    {/* High-res PNG Logo Avatar Badge */}
                    {project.logo && (
                      <div className="absolute -bottom-5 right-5 z-20 w-14 h-14 rounded-2xl bg-[#0c0e14]/95 backdrop-blur-xl border border-white/20 p-2 shadow-2xl group-hover:scale-110 group-hover:border-blue-400 transition-all">
                        <img 
                          src={project.logo} 
                          alt={`${project.title} logo`} 
                          className="w-full h-full object-contain rounded-xl"
                        />
                      </div>
                    )}
                  </div>

                  {/* Body Content */}
                  <div className="p-6 pt-7">
                    <div className="text-xs font-mono text-blue-400 mb-1 flex items-center gap-1.5">
                      {project.featured && <Zap className="w-3 h-3 text-amber-400 fill-amber-400" />}
                      <span>{project.subtitle}</span>
                    </div>
                    
                    <h3 className="text-xl font-bold text-white group-hover:text-blue-300 transition-colors mb-2">
                      {project.title}
                    </h3>
                    
                    <p className="text-sm text-zinc-400 leading-relaxed line-clamp-3 mb-4">
                      {project.description}
                    </p>

                    {/* Tech Badges */}
                    <div className="flex flex-wrap gap-1.5 mb-6">
                      {project.technologies.map(tech => (
                        <span 
                          key={tech} 
                          className="text-[11px] font-mono px-2 py-0.5 rounded bg-white/5 text-zinc-300 border border-white/5"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Footer CTAs */}
                <div className="px-6 pb-6 pt-3 border-t border-white/5 flex items-center justify-between">
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onMouseEnter={() => sound.playHover()}
                    onClick={() => sound.playClick()}
                    className="inline-flex items-center gap-1.5 text-xs font-mono text-zinc-400 hover:text-white transition-colors cursor-pointer"
                  >
                    <Github className="w-4 h-4" />
                    <span>Source</span>
                  </a>

                  <button
                    onClick={() => handleOpenProject(project)}
                    onMouseEnter={() => sound.playHover()}
                    className="inline-flex items-center gap-1 px-3.5 py-1.5 rounded-lg bg-blue-600/20 hover:bg-blue-600 border border-blue-500/30 text-blue-300 hover:text-white text-xs font-medium transition-all cursor-pointer"
                  >
                    <span>Genie Deep View</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </button>
                </div>

              </div>
            </TiltCard>
          ))}
        </motion.div>

        {/* View All Projects CTA */}
        <div className="mt-16 text-center">
          <a
            href="https://github.com/honeysayswork-oss"
            target="_blank"
            rel="noopener noreferrer"
            onMouseEnter={() => sound.playHover()}
            onClick={() => sound.playClick()}
            className="inline-flex items-center gap-2 px-8 py-3.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/15 text-white font-medium text-sm transition-all hover:border-blue-500/50 hover:shadow-lg hover:shadow-blue-500/10 cursor-pointer"
          >
            <Github className="w-4 h-4 text-blue-400" />
            <span>Explore All Repositories on @honeysayswork-oss</span>
            <ExternalLink className="w-4 h-4 opacity-70" />
          </a>
        </div>

      </div>

      {/* Genie Effect Modal Expansion */}
      <AnimatePresence>
        {selectedProject && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/85 backdrop-blur-lg">
            <motion.div
              layoutId={`genie-${selectedProject.id}`}
              initial={{ opacity: 0, scale: 0.6, y: 100 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.7, y: 80 }}
              transition={{ type: "spring", damping: 25, stiffness: 280 }}
              className="relative w-full max-w-3xl bg-[#111318] border border-blue-500/30 rounded-2xl shadow-2xl overflow-hidden max-h-[90vh] flex flex-col"
            >
              {/* Image Banner */}
              <div className="relative aspect-[21/9] w-full overflow-hidden">
                <img 
                  src={selectedProject.image} 
                  alt={selectedProject.title} 
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#111318] via-transparent to-black/60" />

                <button
                  onClick={() => {
                    sound.playClick();
                    setSelectedProject(null);
                  }}
                  className="absolute top-4 right-4 p-2 rounded-xl bg-black/60 backdrop-blur-md border border-white/20 text-white hover:bg-white/20 transition-colors cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>

                <div className="absolute bottom-4 left-6 flex items-center gap-4">
                  {selectedProject.logo && (
                    <div className="w-16 h-16 rounded-2xl bg-[#0c0e14]/90 backdrop-blur-md border border-white/20 p-2 shadow-2xl shrink-0">
                      <img 
                        src={selectedProject.logo} 
                        alt={`${selectedProject.title} logo`} 
                        className="w-full h-full object-contain rounded-xl"
                      />
                    </div>
                  )}

                  <div>
                    <span className="px-2.5 py-1 rounded bg-blue-500/20 text-blue-300 font-mono text-xs border border-blue-500/30">
                      {selectedProject.category}
                    </span>
                    <h3 className="text-2xl sm:text-3xl font-bold text-white mt-1">
                      {selectedProject.title}
                    </h3>
                  </div>
                </div>
              </div>

              {/* Modal Body */}
              <div className="p-6 sm:p-8 overflow-y-auto space-y-6">
                <div>
                  <h4 className="text-xs font-mono uppercase tracking-wider text-blue-400 mb-2">
                    Project Architecture & Deep Dive
                  </h4>
                  <p className="text-zinc-300 leading-relaxed text-sm sm:text-base">
                    {selectedProject.longDescription}
                  </p>
                </div>

                {/* Key Metrics */}
                <div className="p-4 rounded-xl bg-black/40 border border-white/10 flex items-center justify-between">
                  <span className="text-xs font-mono text-zinc-400">BENCHMARK / METRICS:</span>
                  <span className="text-sm font-mono font-bold text-emerald-400">{selectedProject.metrics}</span>
                </div>

                {/* Technologies */}
                <div>
                  <h4 className="text-xs font-mono uppercase tracking-wider text-zinc-400 mb-3">
                    Tech Stack & Integrations
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {selectedProject.technologies.map(t => (
                      <span key={t} className="px-3 py-1 rounded-lg bg-blue-500/10 border border-blue-500/20 text-blue-300 font-mono text-xs">
                        {t}
                      </span>
                    ))}
                  </div>
                </div>

                {/* CTAs */}
                <div className="pt-6 border-t border-white/10 flex items-center justify-end gap-3">
                  <a
                    href={selectedProject.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onMouseEnter={() => sound.playHover()}
                    onClick={() => sound.playClick()}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-white font-medium text-xs font-mono border border-white/10 transition-colors cursor-pointer"
                  >
                    <Github className="w-4 h-4" />
                    <span>View Repository</span>
                  </a>

                  {selectedProject.liveUrl && (
                    <a
                      href={selectedProject.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      onMouseEnter={() => sound.playHover()}
                      onClick={() => sound.playClick()}
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-medium text-xs font-mono shadow-lg shadow-blue-500/25 transition-colors cursor-pointer"
                    >
                      <span>Live Showcase</span>
                      <ExternalLink className="w-4 h-4" />
                    </a>
                  )}
                </div>

              </div>

            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </section>
  );
};
