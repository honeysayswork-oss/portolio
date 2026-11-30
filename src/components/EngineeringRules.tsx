import React from 'react';
import { motion } from 'framer-motion';

export const EngineeringRules: React.FC = () => {
  const rules = [
    { num: "001", text: "BE PROLIFIC. GREAT CODE STEMS FROM RELENTLESS EXECUTION AND CONTINUOUS SHIPMENT." },
    { num: "002", text: "LOCK DOWN INVARIANTS BEFORE MERGING. CODE WITHOUT RIGOROUS CONTRACTS IS JUST DEBT IN DISGUISE." },
    { num: "003", text: "ZERO COMPILER WARNINGS. STRICT FLAGS (-Wall -Wextra -Wpedantic) ALWAYS ON." },
    { num: "004", text: "NEVER CLAIM TESTS YOU DID NOT RUN. REPRODUCIBILITY IS THE ONLY CURRENCY THAT MATTERS." },
    { num: "005", text: "TEST BOUNDARIES, NOT JUST THE HAPPY PATH. 0, 1, EMPTY BUFFERS, AND OVERFLOWS DEFINE REALITY." },
    { num: "006", text: "PROVE EMPIRICAL BIG-O COMPLEXITY. BENCHMARK WITH ISOLATED HIGH-RESOLUTION TIMERS." },
    { num: "007", text: "SHIP LIKE A STARTUP, ENGINEER WITH ZERO TOLERANCE FOR BUGS." }
  ];

  return (
    <section className="py-24 bg-[#000000] relative overflow-hidden border-t border-white/10">
      
      {/* Numbered Header Rule */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-16">
        <div className="flex items-center justify-between py-3 border-b border-white/10 text-xs font-mono text-[#6B6B6B]">
          <span>[ 06 / 07 ]</span>
          <span className="uppercase tracking-widest text-[#F4F1EE]">ENGINEERING RULES // POOL RULES</span>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Intro Tagline */}
        <div className="max-w-3xl mb-12">
          <span className="inline-block px-3 py-1 rounded bg-[#F44849]/10 text-[#F44849] font-mono text-xs uppercase tracking-widest border border-[#F44849]/20 mb-4">
            001–007 POOL RULES
          </span>
          <h2 className="text-3xl sm:text-5xl font-bold tracking-tight text-[#F4F1EE] leading-tight">
            The rules of engagement. <br />
            <span className="text-[#6B6B6B]">How we write code that lasts.</span>
          </h2>
        </div>

        {/* Large Rounded Dark Container */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="relative rounded-3xl bg-[#111111] border border-white/10 p-8 sm:p-12 shadow-2xl"
        >
          {/* Corner Reticles */}
          <span className="absolute top-3 left-3 text-[#FF4C24] font-mono text-sm">┌</span>
          <span className="absolute top-3 right-3 text-[#FF4C24] font-mono text-sm">┐</span>
          <span className="absolute bottom-3 left-3 text-[#FF4C24] font-mono text-sm">└</span>
          <span className="absolute bottom-3 right-3 text-[#FF4C24] font-mono text-sm">┘</span>

          <div className="divide-y divide-white/5 space-y-4">
            {rules.map((rule) => (
              <div 
                key={rule.num} 
                className="pt-4 first:pt-0 flex flex-col sm:flex-row sm:items-baseline gap-3 sm:gap-6 group"
              >
                <span className="font-mono text-xs font-bold text-[#FF4C24] shrink-0 tracking-wider">
                  {rule.num}.
                </span>
                <p className="font-mono text-xs sm:text-sm text-[#CCCCCC] group-hover:text-white transition-colors tracking-wide uppercase leading-relaxed">
                  {rule.text}
                </p>
              </div>
            ))}
          </div>

          {/* Bottom Attribution */}
          <div className="mt-10 pt-6 border-t border-white/10 flex items-center justify-between text-xs font-mono text-[#6B6B6B]">
            <span>HONEY KUMAR // (2025–PRESENT)</span>
            <span className="text-[#FF4C24]">NST ADYPU // B.TECH CSE</span>
          </div>

        </motion.div>

      </div>
    </section>
  );
};
