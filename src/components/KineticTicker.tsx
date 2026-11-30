import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles, Terminal, Cpu, GitPullRequest, ShieldCheck } from 'lucide-react';

interface KineticTickerProps {
  direction?: 'left' | 'right';
  className?: string;
}

export const KineticTicker: React.FC<KineticTickerProps> = ({
  direction = 'left',
  className = '',
}) => {
  const items = [
    { label: 'HONEY KUMAR', icon: Terminal, color: 'text-cyberCyan' },
    { label: 'KILARI EV CHARGING NETWORK', icon: Sparkles, color: 'text-amber-400' },
    { label: 'PULSAR AI STREAMING ENGINE', icon: Cpu, color: 'text-blue-400' },
    { label: 'TRIPMATE SMART TRAVEL', icon: Sparkles, color: 'text-pink-400' },
    { label: '10/10 S&AI PULL REQUESTS', icon: GitPullRequest, color: 'text-neonGreen' },
    { label: 'NST ADYPU CSE (AI & SYSTEMS)', icon: Sparkles, color: 'text-electric' },
    { label: 'C++17 ALGORITHMIC INVARIANTS', icon: Cpu, color: 'text-purple-400' },
    { label: '100% PASSING AUTOMATED TESTS', icon: ShieldCheck, color: 'text-emerald-400' },
  ];

  return (
    <div className={`relative w-full overflow-hidden py-4 bg-black/40 border-y border-white/5 backdrop-blur-md select-none ${className}`}>
      {/* Edge Gradient Masks */}
      <div className="pointer-events-none absolute left-0 top-0 bottom-0 w-24 bg-gradient-to-r from-[#08090C] to-transparent z-10" />
      <div className="pointer-events-none absolute right-0 top-0 bottom-0 w-24 bg-gradient-to-l from-[#08090C] to-transparent z-10" />

      <motion.div
        animate={{
          x: direction === 'left' ? ['0%', '-50%'] : ['-50%', '0%'],
        }}
        transition={{
          duration: 25,
          repeat: Infinity,
          ease: 'linear',
        }}
        className="flex items-center gap-8 whitespace-nowrap w-max"
      >
        {/* Render twice for continuous loop */}
        {[...items, ...items].map((item, idx) => {
          const Icon = item.icon;
          return (
            <div key={idx} className="flex items-center gap-3">
              <Icon className={`w-3.5 h-3.5 ${item.color}`} />
              <span className="text-xs font-mono font-bold tracking-widest text-zinc-300">
                {item.label}
              </span>
              <span className="text-zinc-600 font-mono mx-2">///</span>
            </div>
          );
        })}
      </motion.div>
    </div>
  );
};
