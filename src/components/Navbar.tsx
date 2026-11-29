import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Github, Linkedin, Instagram, Menu, X, Terminal, ExternalLink, FileText, Volume2, VolumeX } from 'lucide-react';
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
      setIsScrolled(window.scrollY > 40);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleSound = () => {
    const newState = sound.toggle();
    setSoundEnabled(newState);
  };

  const navLinks = [
    { name: 'Home', href: '#hero' },
    { name: 'About', href: '#about' },
    { name: 'Skills', href: '#skills' },
    { name: 'S&AI PRs', href: '#sai-contributions' },
    { name: 'Projects', href: '#projects' },
    { name: 'Experience', href: '#experience' },
    { name: 'Services', href: '#services' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <header className="fixed top-4 left-0 right-0 z-40 px-4 md:px-8 max-w-7xl mx-auto">
      <motion.nav
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5 }}
        className={`flex items-center justify-between px-5 py-3 rounded-2xl transition-all duration-300 ${
          isScrolled
            ? 'glass-panel shadow-[0_8px_32px_rgba(0,0,0,0.6)] border-white/10 bg-[#0d1017]/90 backdrop-blur-xl'
            : 'bg-charcoal/40 backdrop-blur-md border border-white/5'
        }`}
      >
        {/* Logo */}
        <a 
          href="#hero" 
          onMouseEnter={() => sound.playHover()}
          className="flex items-center gap-2.5 group cursor-pointer"
        >
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-electric via-cyberCyan to-indigo-600 flex items-center justify-center text-midnight font-bold text-sm shadow-[0_0_15px_rgba(112,165,255,0.4)] group-hover:scale-105 transition-transform">
            HK
          </div>
          <span className="font-mono font-bold tracking-tight text-white group-hover:text-electric transition-colors">
            HONEY<span className="text-cyberCyan">.DEV</span>
          </span>
        </a>

        {/* Desktop Nav Items */}
        <div className="hidden lg:flex items-center gap-1 text-xs font-medium text-zinc-300">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onMouseEnter={() => sound.playHover()}
              className={`px-3 py-1.5 rounded-lg hover:text-white hover:bg-white/5 transition-all ${
                link.name.includes('S&AI')
                  ? 'text-cyberCyan font-semibold bg-cyberCyan/10 border border-cyberCyan/20 hover:bg-cyberCyan/20'
                  : ''
              }`}
            >
              {link.name}
            </a>
          ))}
        </div>

        {/* Social Icons, Sound Toggle & Resume CTA */}
        <div className="hidden sm:flex items-center gap-2.5">
          {/* Sound FX Toggle */}
          <button
            onClick={toggleSound}
            onMouseEnter={() => sound.playHover()}
            className={`p-2 rounded-xl text-xs font-mono transition-all flex items-center gap-1.5 cursor-pointer border ${
              soundEnabled
                ? 'bg-blue-500/10 border-blue-500/30 text-blue-400 shadow-[0_0_10px_rgba(112,165,255,0.2)]'
                : 'bg-white/5 border-white/10 text-zinc-400 hover:text-white'
            }`}
            title={soundEnabled ? 'Disable Cyber Sound FX' : 'Enable Cyber Sound FX'}
          >
            {soundEnabled ? (
              <>
                <Volume2 className="w-3.5 h-3.5 text-blue-400 animate-pulse" />
                <span className="text-[10px] hidden xl:inline">SFX: ON</span>
              </>
            ) : (
              <>
                <VolumeX className="w-3.5 h-3.5" />
                <span className="text-[10px] hidden xl:inline">SFX: OFF</span>
              </>
            )}
          </button>

          <a
            href="https://github.com/honeysayswork-oss"
            target="_blank"
            rel="noopener noreferrer"
            onMouseEnter={() => sound.playHover()}
            className="p-2 rounded-lg text-zinc-400 hover:text-white hover:bg-white/5 transition-colors"
            title="GitHub Profile"
          >
            <Github className="w-4 h-4" />
          </a>
          <a
            href="https://www.linkedin.com/in/honey-kumar-87ba15395/"
            target="_blank"
            rel="noopener noreferrer"
            onMouseEnter={() => sound.playHover()}
            className="p-2 rounded-lg text-zinc-400 hover:text-white hover:bg-white/5 transition-colors"
            title="LinkedIn Profile"
          >
            <Linkedin className="w-4 h-4" />
          </a>
          <a
            href="https://www.instagram.com/honeybun.hi/"
            target="_blank"
            rel="noopener noreferrer"
            onMouseEnter={() => sound.playHover()}
            className="p-2 rounded-lg text-zinc-400 hover:text-white hover:bg-white/5 transition-colors"
            title="Instagram Profile"
          >
            <Instagram className="w-4 h-4" />
          </a>

          {onOpenResume && (
            <button
              onClick={() => {
                sound.playWarp();
                onOpenResume();
              }}
              onMouseEnter={() => sound.playHover()}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-zinc-300 hover:text-white text-xs font-medium transition-all cursor-pointer"
            >
              <FileText className="w-3.5 h-3.5 text-blue-400" />
              <span>Resume</span>
            </button>
          )}

          <a
            href="#contact"
            onMouseEnter={() => sound.playHover()}
            className="hidden md:inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-electric/15 hover:bg-electric/25 border border-electric/30 text-electric text-xs font-medium transition-all hover:scale-105 active:scale-95"
          >
            Let's Talk
          </a>
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => {
            sound.playClick();
            setMobileMenuOpen(!mobileMenuOpen);
          }}
          className="p-2 rounded-lg text-zinc-400 hover:text-white lg:hidden cursor-pointer"
          aria-label="Toggle Navigation"
        >
          {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </motion.nav>

      {/* Mobile Menu Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.98 }}
            transition={{ duration: 0.2 }}
            className="lg:hidden mt-2 p-4 rounded-2xl glass-panel border border-white/10 shadow-2xl flex flex-col gap-2 bg-[#0d1017]/95 backdrop-blur-xl"
          >
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className={`px-4 py-2.5 rounded-xl text-sm transition-all ${
                  link.name.includes('S&AI')
                    ? 'text-cyberCyan font-semibold bg-cyberCyan/10 border border-cyberCyan/20'
                    : 'text-zinc-300 hover:text-white hover:bg-white/5'
                }`}
              >
                {link.name}
              </a>
            ))}

            {onOpenResume && (
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenResume();
                }}
                className="flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium bg-blue-600/20 text-blue-300 border border-blue-500/30"
              >
                <FileText className="w-4 h-4" />
                <span>View Resume</span>
              </button>
            )}

            <div className="flex items-center justify-around pt-3 mt-2 border-t border-white/10">
              <a
                href="https://github.com/honeysayswork-oss"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 text-xs text-zinc-400 hover:text-white"
              >
                <Github className="w-4 h-4" /> GitHub
              </a>
              <a
                href="https://www.linkedin.com/in/honey-kumar-87ba15395/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 text-xs text-zinc-400 hover:text-white"
              >
                <Linkedin className="w-4 h-4" /> LinkedIn
              </a>
              <a
                href="https://www.instagram.com/honeybun.hi/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 text-xs text-zinc-400 hover:text-white"
              >
                <Instagram className="w-4 h-4" /> Instagram
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
