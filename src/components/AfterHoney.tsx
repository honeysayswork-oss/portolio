import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

export const AfterHoney: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  const cards = [
    {
      num: "[01]",
      title: "MOVE FASTER.",
      description: "WE DON'T CHASE DEADLINES. WE PREVENT DELAYS WITH RIGOROUS SPECS. EVERY SPRINT DELIVERS CLEAN, MERGE-READY CODE THAT RUNS WITH ZERO COMPILER WARNINGS AND ZERO REGRESSIONS."
    },
    {
      num: "[02]",
      title: "PRODUCE MORE.",
      description: "GREAT ENGINEERS, LIKE ARTISTS, ARE PROLIFIC. 10 VERIFIED OPEN-SOURCE PULL REQUESTS, 3 FULL-STACK PRODUCTION APPS (KILARI, PULSAR AI, TRIPMATE), AND CONTINUOUS CONTRIBUTIONS."
    },
    {
      num: "[03]",
      title: "PROVE EVERY INVARIANT.",
      description: "NO FLUFF. NO UNTESTED HAPPY PATHS. EVERY DATA STRUCTURE, PRIMALITY SIEVE, AND CRYPTOGRAPHIC STREAM IS VERIFIED WITH EMPIRICAL BIG-O BOUNDS AND DETERMINISTIC MUTATION TESTING."
    },
    {
      num: "[04]",
      title: "BUILD BEAUTIFULLY.",
      description: "LOW-LEVEL C++ ALGORITHMIC RIGOR MEETS HIGH-CRAFT DIGITAL INTERFACES. FAST, RESPONSIVE, LUXURY-PUNK AESTHETICS DESIGNED FOR MAXIMUM IMPACT."
    }
  ];

  return (
    <section ref={containerRef} className="py-28 bg-[#000000] relative overflow-hidden border-t border-white/10">
      
      {/* Numbered Header Rule */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-16">
        <div className="flex items-center justify-between py-3 border-b border-white/10 text-xs font-mono text-[#6B6B6B]">
          <span>[ 04 / 07 ]</span>
          <span className="uppercase tracking-widest text-[#F4F1EE]">AFTER HONEY // ENGINEERING IMPACT</span>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Column: Sticky Oversized Headline */}
          <div className="lg:col-span-6 lg:sticky lg:top-36 space-y-6">
            <div className="text-4xl sm:text-6xl md:text-7xl font-bold tracking-tight uppercase leading-none font-sans select-none">
              <span className="text-[#3D3D3D] block transition-colors duration-500">
                BEFORE //
              </span>
              <span className="text-[#FF4C24] block drop-shadow-[0_0_35px_rgba(255,76,36,0.4)]">
                HONEY©
              </span>
            </div>
            
            <p className="text-sm font-mono text-[#999999] uppercase tracking-wider max-w-md leading-relaxed">
              WHAT HAPPENS WHEN SYSTEMS PROGRAMMING MEETS RELENTLESS EXECUTION SPEED AND BEAUTIFUL DIGITAL CRAFT.
            </p>

            <div className="pt-4 hidden lg:block">
              <div className="w-16 h-1 bg-[#FF4C24]" />
            </div>
          </div>

          {/* Right Column: Frosted Glass Scrolling Cards */}
          <div className="lg:col-span-6 space-y-8">
            {cards.map((card, idx) => (
              <motion.div
                key={card.num}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="relative rounded-2xl bg-[#151515]/90 border border-white/10 p-7 sm:p-9 backdrop-blur-xl shadow-2xl group hover:border-[#FF4C24]/50 transition-all duration-300"
              >
                {/* 4 Corner Orange-Red Reticles */}
                <span className="absolute top-2 left-2 text-[#FF4C24] font-mono text-xs opacity-60 group-hover:opacity-100">┌</span>
                <span className="absolute top-2 right-2 text-[#FF4C24] font-mono text-xs opacity-60 group-hover:opacity-100">┐</span>
                <span className="absolute bottom-2 left-2 text-[#FF4C24] font-mono text-xs opacity-60 group-hover:opacity-100">└</span>
                <span className="absolute bottom-2 right-2 text-[#FF4C24] font-mono text-xs opacity-60 group-hover:opacity-100">┘</span>

                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-xl sm:text-2xl font-bold tracking-tight text-[#F4F1EE] group-hover:text-[#FF4C24] transition-colors">
                    {card.title}
                  </h3>
                  <span className="font-mono text-xs text-[#FF4C24] bg-[#FF4C24]/10 px-2.5 py-0.5 rounded border border-[#FF4C24]/20">
                    {card.num}
                  </span>
                </div>

                <p className="font-mono text-xs sm:text-sm text-[#A8A8A8] leading-relaxed tracking-wide uppercase">
                  {card.description}
                </p>
              </motion.div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
};
