import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Terminal, ShieldCheck, Sparkles } from 'lucide-react';
import { sound } from '../utils/audio';

interface CyberBootloaderProps {
  onComplete: () => void;
}

export const CyberBootloader: React.FC<CyberBootloaderProps> = ({ onComplete }) => {
  const [progress, setProgress] = useState(0);
  const [logIndex, setLogIndex] = useState(0);

  const logs = [
    'BOOT: Initializing Honey OS v2.6.0 kernel...',
    'SYSTEM: Verifying NST ADYPU Developer Identity [URN: e26b07f0717]... OK',
    'CONTRACTS: Auditing 10 S&AI Pull Requests (#42 - #51)... 100% VERIFIED',
    'ENGINES: Mounting 3D Genie Perspective & WebGL Constellations...',
    'STATUS: All Invariants Locked. Launching Developer Cockpit...',
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(timer);
          setTimeout(() => {
            sound.playSuccess();
            onComplete();
          }, 300);
          return 100;
        }
        return prev + 2;
      });
    }, 24);

    return () => clearInterval(timer);
  }, [onComplete]);

  useEffect(() => {
    const step = Math.floor((progress / 100) * logs.length);
    if (step < logs.length) {
      setLogIndex(step);
    }
  }, [progress, logs.length]);

  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, y: -40 }}
      transition={{ duration: 0.6, ease: 'easeInOut' }}
      className="fixed inset-0 z-50 bg-[#08090C] flex flex-col items-center justify-center p-6 select-none font-mono"
    >
      {/* Background Matrix-like glow */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(0,229,255,0.08)_0%,transparent_70%)] pointer-events-none" />

      <div className="w-full max-w-md relative z-10 space-y-6">
        {/* Terminal Header */}
        <div className="flex items-center justify-between pb-3 border-b border-white/10 text-xs">
          <div className="flex items-center gap-2 text-zinc-400">
            <Terminal className="w-4 h-4 text-cyberCyan" />
            <span>HONEY_SYSTEM_BOOT // 2026</span>
          </div>
          <span className="text-neonGreen text-[11px] font-bold">READY</span>
        </div>

        {/* Progress Display */}
        <div className="space-y-2">
          <div className="flex items-center justify-between text-xs text-zinc-400">
            <span>COMPILATION & CONTRACT AUDIT</span>
            <span className="text-cyberCyan font-bold">{progress}%</span>
          </div>
          <div className="h-1.5 w-full bg-white/10 rounded-full overflow-hidden p-[1px]">
            <motion.div
              style={{ width: `${progress}%` }}
              className="h-full bg-gradient-to-r from-electric via-cyberCyan to-neonGreen rounded-full shadow-[0_0_12px_#00E5FF]"
            />
          </div>
        </div>

        {/* Live Terminal Log Line */}
        <div className="h-12 flex items-center">
          <p className="text-xs text-zinc-300 leading-relaxed font-mono">
            <span className="text-cyberCyan mr-2">&gt;</span>
            {logs[logIndex]}
          </p>
        </div>

        {/* Skip Button */}
        <div className="pt-4 flex justify-end">
          <button
            onClick={() => {
              sound.playClick();
              onComplete();
            }}
            className="text-[11px] text-zinc-500 hover:text-zinc-300 transition-colors uppercase tracking-widest cursor-pointer"
          >
            [ Skip Boot Sequence ]
          </button>
        </div>
      </div>
    </motion.div>
  );
};
