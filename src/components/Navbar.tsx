import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Github, Linkedin, Instagram, Menu, X, Terminal, ExternalLink, FileText, Volume2, VolumeX, ArrowUpRight } from 'lucide-react';
import { sound } from '../utils/audio';

interface NavbarProps {
  onOpenResume?: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenResume }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [soundEnabled, setSoundEnabled] = useState(sound.enabled);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 30);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleSound = () => {
    const newState = sound.toggle();
    setSoundEnabled(newState);
  };

  const navLinks = [
    { name: 'ABOUT', href: '#about' },
    { name: 'PROJECTS', href: '#projects' },
    { name: 'S&AI PRs', href: '#sai-contributions' },
    { name: 'RULES', href: '#rules' },
    { name: 'CONTACT', href: '#contact' },
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-40 bg-[#000000]/80 backdrop-blur-md border-b border-white/10 transition-all duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-14 sm:h-16 flex items-center justify-between">
        
        {/* Left: Stacked Wordmark (Exact withhoney.com Style) */}
        <a 
          href="#hero" 
          onMouseEnter={() => sound.playHover()}
          className="flex flex-col group cursor-pointer"
        >
          <span className="font-sans font-black tracking-tighter text-white text-base sm:text-lg leading-none group-hover:text-[#F44849] transition-colors">
            HONEY—
          </span>
          <span className="font-mono text-[10px] text-[#6B6B6B] leading-none mt-0.5">
            ©2026
          </span>
        </a>

        {/* Center: Monospace Nav Links with Tiny Circular Status Dots */}
        <div className="hidden md:flex items-center gap-6 text-xs font-mono text-[#A8A8A8]">
          <a
            href="mailto:honeysayswork@gmail.com"
            onMouseEnter={() => sound.playHover()}
            className="hover:text-white transition-colors flex items-center gap-1.5"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
            <span>HONEYSAYSWORK@GMAIL.COM</span>
          </a>

          <a
            href="https://github.com/honeysayswork-oss"
            target="_blank"
            rel="noopener noreferrer"
            onMouseEnter={() => sound.playHover()}
            className="hover:text-white transition-colors flex items-center gap-1"
          >
            <span>GITHUB</span>
            <ArrowUpRight className="w-3 h-3 opacity-60" />
          </a>

          <a
            href="https://www.linkedin.com/in/honey-kumar-87ba15395/"
            target="_blank"
            rel="noopener noreferrer"
            onMouseEnter={() => sound.playHover()}
            className="hover:text-white transition-colors flex items-center gap-1"
          >
            <span>LINKEDIN</span>
            <ArrowUpRight className="w-3 h-3 opacity-60" />
          </a>
        </div>

        {/* Right: Sound Toggle + Coral-Red Solid CTA Pill (Exact withhoney.com Style!) */}
        <div className="flex items-center gap-3">
          
          {/* Sound Toggle */}
          <button
            onClick={toggleSound}
            onMouseEnter={() => sound.playHover()}
            className="p-1.5 rounded-lg text-xs font-mono transition-all text-[#6B6B6B] hover:text-white cursor-pointer"
            title={soundEnabled ? 'Disable SFX' : 'Enable SFX'}
          >
            {soundEnabled ? (
              <Volume2 className="w-4 h-4 text-[#F44849]" />
            ) : (
              <VolumeX className="w-4 h-4" />
            )}
          </button>

          {/* Quick Nav Anchors */}
          <div className="hidden lg:flex items-center gap-4 text-xs font-mono text-[#888888]">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onMouseEnter={() => sound.playHover()}
                className="hover:text-white transition-colors"
              >
                {link.name}
              </a>
            ))}
          </div>

          {/* Solid Coral Red Pill CTA */}
          {onOpenResume && (
            <button
              onClick={() => {
                sound.playWarp();
                onOpenResume();
              }}
              onMouseEnter={() => sound.playHover()}
              className="inline-flex items-center justify-center px-4 py-1.5 rounded-full bg-[#F44849] hover:bg-[#FF4C24] text-black font-mono font-bold text-xs uppercase tracking-wider transition-all shadow-md shadow-[#F44849]/20 cursor-pointer"
            >
              <span>RESUME ↗</span>
            </button>
          )}

          {/* Mobile Menu Button */}
          <button
            onClick={() => {
              sound.playClick();
              setMobileMenuOpen(!mobileMenuOpen);
            }}
            className="p-1.5 text-zinc-400 hover:text-white md:hidden cursor-pointer"
            aria-label="Toggle Navigation"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>

        </div>

      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-black/95 border-b border-white/10 px-6 py-4 space-y-3 font-mono text-xs"
          >
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="block text-[#CCCCCC] hover:text-white py-1"
              >
                {link.name}
              </a>
            ))}

            <div className="pt-3 border-t border-white/10 flex items-center justify-between text-[#6B6B6B]">
              <a href="https://github.com/honeysayswork-oss" target="_blank" rel="noopener noreferrer" className="hover:text-white">
                GITHUB
              </a>
              <a href="https://www.linkedin.com/in/honey-kumar-87ba15395/" target="_blank" rel="noopener noreferrer" className="hover:text-white">
                LINKEDIN
              </a>
              <a href="mailto:honeysayswork@gmail.com" className="hover:text-white">
                EMAIL
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

    </header>
  );
};
