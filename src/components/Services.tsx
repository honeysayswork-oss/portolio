import React from 'react';
import { motion } from 'framer-motion';
import { 
  Sparkles, 
  Layout, 
  Cpu, 
  Code2, 
  ArrowRight, 
  Check, 
  Layers 
} from 'lucide-react';

export const Services: React.FC = () => {
  const services = [
    {
      step: "01",
      icon: Layout,
      title: "Frontend Engineering",
      tagline: "Modern, Responsive & Interactive Experiences",
      description: "Crafting visually striking, performant web applications using React, TypeScript, Tailwind CSS, and Framer Motion. Engineered with mobile-first responsiveness and accessible design tokens.",
      features: [
        "Component-Driven React / Vite",
        "Fluid 3D Animations & Framer Motion",
        "Mobile-First Responsive Layouts",
        "Zero-Layout Shift & 60 FPS Smoothness"
      ]
    },
    {
      step: "02",
      icon: Cpu,
      title: "Systems & Algorithm Verification",
      tagline: "Rigorous Contracts & Performance Profiling",
      description: "Writing provable, contract-tested C++ and Python implementations. Ensuring mathematical invariants, empirical Big-O bounds, and mutation-tested error boundaries.",
      features: [
        "Strict C++17/20 Implementation",
        "Automated Python Regression Runners",
        "Big-O Benchmark Validation",
        "Boundary & Mutation Testing"
      ]
    },
    {
      step: "03",
      icon: Code2,
      title: "Full-Stack Development",
      tagline: "End-to-End Application Architecture",
      description: "Building scalable, maintainable full-stack systems. Integrating reactive frontends with RESTful APIs, asynchronous agent pipelines, and automated CI/CD workflows.",
      features: [
        "REST API & Service Architecture",
        "Stateful Workflows & Data Modeling",
        "Git Etiquette & Open Source CI/CD",
        "Containerization with Docker"
      ]
    }
  ];

  return (
    <section id="services" className="py-24 bg-[#08090C] relative overflow-hidden">
      {/* Background Lighting */}
      <div className="absolute top-1/2 left-0 w-72 h-72 bg-blue-600/10 rounded-full blur-[128px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-xs font-mono tracking-widest uppercase mb-3">
            <Sparkles className="w-3.5 h-3.5" />
            05 // Capabilities & Services
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-white">
            WHAT I <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-sky-300 to-indigo-400">CAN DO</span>
          </h2>
          <p className="mt-3 text-zinc-400 text-base sm:text-lg">
            High-caliber software development combining algorithmic foundation with modern digital design.
          </p>
        </div>

        {/* 3 Services Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {services.map((srv, idx) => {
            const IconComponent = srv.icon;

            return (
              <motion.div
                key={srv.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.15 }}
                className="group relative rounded-2xl p-[1px] bg-gradient-to-b from-white/10 via-white/5 to-transparent hover:from-blue-500/50 hover:via-indigo-500/30 hover:to-transparent transition-all duration-300"
              >
                <div className="h-full bg-[#111318]/90 backdrop-blur-xl rounded-2xl p-7 flex flex-col justify-between border border-white/5">
                  <div>
                    {/* Header with Step & Icon */}
                    <div className="flex items-center justify-between mb-6">
                      <div className="w-12 h-12 rounded-xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center text-blue-400 group-hover:scale-110 transition-transform">
                        <IconComponent className="w-6 h-6" />
                      </div>
                      <span className="font-mono text-2xl font-bold text-white/10 group-hover:text-blue-500/30 transition-colors">
                        {srv.step}
                      </span>
                    </div>

                    <h3 className="text-xl font-bold text-white group-hover:text-blue-300 transition-colors mb-1">
                      {srv.title}
                    </h3>
                    <div className="text-xs font-mono text-blue-400 mb-4">
                      {srv.tagline}
                    </div>

                    <p className="text-sm text-zinc-400 leading-relaxed mb-6">
                      {srv.description}
                    </p>

                    {/* Features checklist */}
                    <div className="space-y-2.5 mb-6 pt-4 border-t border-white/5">
                      {srv.features.map((feat, fIdx) => (
                        <div key={fIdx} className="flex items-center gap-2.5 text-xs text-zinc-300">
                          <div className="w-4 h-4 rounded-full bg-blue-500/10 flex items-center justify-center shrink-0">
                            <Check className="w-2.5 h-2.5 text-blue-400" />
                          </div>
                          <span>{feat}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <a
                    href="#contact"
                    className="inline-flex items-center gap-2 text-xs font-mono text-blue-400 hover:text-blue-300 pt-2 transition-colors group/link"
                  >
                    <span>Request Collaboration</span>
                    <ArrowRight className="w-3.5 h-3.5 group-hover/link:translate-x-1 transition-transform" />
                  </a>

                </div>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
