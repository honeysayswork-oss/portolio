import React from 'react';
import { motion } from 'framer-motion';

export const TopDripBar: React.FC = () => {
  return (
    <div className="w-full relative h-6 overflow-visible pointer-events-none z-30 select-none">
      {/* Hairline Border with Dripping Beads */}
      <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-[#FF4C24]/60 to-transparent" />

      {/* SVG Animated Dripping Honey Drops */}
      <svg className="w-full h-8 overflow-visible" preserveAspectRatio="none" viewBox="0 0 1200 32">
        <defs>
          <linearGradient id="dripGradient" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#FF4C24" stopOpacity="0.9" />
            <stop offset="60%" stopColor="#F44849" stopOpacity="0.8" />
            <stop offset="100%" stopColor="#FFA726" stopOpacity="0.95" />
          </linearGradient>
          <filter id="honeyGlow" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="3" result="blur" />
            <feComposite in="SourceGraphic" in2="blur" operator="over" />
          </filter>
        </defs>

        {/* Liquid Stalactites / Drips hanging with physics */}
        {[
          { cx: 80, r: 4, h: 14, delay: 0 },
          { cx: 210, r: 6, h: 22, delay: 1.2 },
          { cx: 340, r: 3.5, h: 10, delay: 0.6 },
          { cx: 500, r: 5, h: 18, delay: 2.1 },
          { cx: 620, r: 7, h: 26, delay: 0.9 },
          { cx: 780, r: 4.5, h: 15, delay: 1.7 },
          { cx: 920, r: 6, h: 20, delay: 0.3 },
          { cx: 1080, r: 5, h: 16, delay: 1.5 },
        ].map((drip, idx) => (
          <g key={idx}>
            {/* Hanging filament */}
            <motion.path
              d={`M ${drip.cx - 10} 0 Q ${drip.cx} ${drip.h * 1.3} ${drip.cx + 10} 0 Z`}
              fill="url(#dripGradient)"
              filter="url(#honeyGlow)"
              animate={{
                d: [
                  `M ${drip.cx - 10} 0 Q ${drip.cx} ${drip.h} ${drip.cx + 10} 0 Z`,
                  `M ${drip.cx - 8} 0 Q ${drip.cx} ${drip.h * 1.4} ${drip.cx + 8} 0 Z`,
                  `M ${drip.cx - 10} 0 Q ${drip.cx} ${drip.h} ${drip.cx + 10} 0 Z`,
                ],
              }}
              transition={{
                duration: 2.5 + (idx % 3) * 0.5,
                repeat: Infinity,
                ease: 'easeInOut',
                delay: drip.delay,
              }}
            />

            {/* Dripping Drop bead detaching & dropping */}
            <motion.circle
              cx={drip.cx}
              r={drip.r}
              fill="#FFA726"
              filter="url(#honeyGlow)"
              animate={{
                cy: [drip.h, drip.h + 12, drip.h + 30, drip.h],
                opacity: [0.9, 1, 0, 0.9],
                scale: [1, 1.2, 0.4, 1],
              }}
              transition={{
                duration: 3 + (idx % 2) * 0.8,
                repeat: Infinity,
                ease: 'easeIn',
                delay: drip.delay + 0.5,
              }}
            />
          </g>
        ))}
      </svg>
    </div>
  );
};
