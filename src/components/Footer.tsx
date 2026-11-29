import React from 'react';
import { 
  ArrowUp, 
  Github, 
  Linkedin, 
  Instagram, 
  Mail, 
  Terminal, 
  Heart,
  GitPullRequest
} from 'lucide-react';

export const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navLinks = [
    { name: "About", href: "#about" },
    { name: "Skills", href: "#skills" },
    { name: "S&AI PRs", href: "#sai-contributions" },
    { name: "Projects", href: "#projects" },
    { name: "Experience", href: "#experience" },
    { name: "Services", href: "#services" },
    { name: "Contact", href: "#contact" }
  ];

  return (
    <footer className="bg-[#050608] border-t border-white/10 pt-16 pb-12 relative overflow-hidden">
      {/* Background Japanese Watermark */}
      <div className="absolute bottom-0 right-10 text-[10rem] font-bold text-white/[0.01] select-none pointer-events-none font-mono">
        完
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Main Footer Row */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-white/5">
          
          {/* Brand Info */}
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-blue-600 to-indigo-500 flex items-center justify-center text-white font-mono font-bold shadow-md shadow-blue-500/20">
                HK
              </div>
              <span className="font-mono text-lg font-bold tracking-wider text-white">
                HONEY KUMAR
              </span>
            </div>

            <p className="text-sm text-zinc-400 max-w-sm leading-relaxed">
              Software Developer | Open Source Contributor | Systems & AI Enthusiast | Problem Solver. Crafting mathematically rigorous code and futuristic digital interfaces.
            </p>

            <div className="text-xs font-mono text-blue-400">
              URN: e26b07f0717 · NST ADYPU
            </div>
          </div>

          {/* Quick Nav Links */}
          <div className="md:col-span-4">
            <div className="text-xs font-mono uppercase tracking-wider text-zinc-400 mb-4">
              Navigation Index
            </div>
            <div className="grid grid-cols-2 gap-2">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className="text-sm text-zinc-400 hover:text-white transition-colors"
                >
                  {link.name}
                </a>
              ))}
            </div>
          </div>

          {/* Socials & S&AI Quick Link */}
          <div className="md:col-span-3 space-y-4">
            <div className="text-xs font-mono uppercase tracking-wider text-zinc-400 mb-3">
              Developer Connections
            </div>
            
            <div className="flex items-center gap-3">
              <a
                href="https://github.com/honeysayswork-oss"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-xl bg-white/5 hover:bg-blue-600/20 border border-white/10 hover:border-blue-500/40 flex items-center justify-center text-zinc-300 hover:text-white transition-all"
                title="GitHub"
              >
                <Github className="w-4 h-4" />
              </a>

              <a
                href="https://www.linkedin.com/in/honey-kumar-87ba15395/"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-xl bg-white/5 hover:bg-blue-600/20 border border-white/10 hover:border-blue-500/40 flex items-center justify-center text-zinc-300 hover:text-white transition-all"
                title="LinkedIn"
              >
                <Linkedin className="w-4 h-4" />
              </a>

              <a
                href="https://www.instagram.com/honeybun.hi/"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-xl bg-white/5 hover:bg-pink-600/20 border border-white/10 hover:border-pink-500/40 flex items-center justify-center text-zinc-300 hover:text-white transition-all"
                title="Instagram"
              >
                <Instagram className="w-4 h-4" />
              </a>

              <a
                href="mailto:honeysayswork@gmail.com"
                className="w-10 h-10 rounded-xl bg-white/5 hover:bg-emerald-600/20 border border-white/10 hover:border-emerald-500/40 flex items-center justify-center text-zinc-300 hover:text-white transition-all"
                title="Email"
              >
                <Mail className="w-4 h-4" />
              </a>
            </div>

            <a
              href="https://github.com/S-AI-Projects/C-Plus-Plus/pulls?q=is%3Apr+author%3Ahoneysayswork-oss"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-xs font-mono text-emerald-400 hover:text-emerald-300 transition-colors pt-2"
            >
              <GitPullRequest className="w-3.5 h-3.5" />
              <span>Verified 10/10 S&AI Pull Requests</span>
            </a>
          </div>

        </div>

        {/* Bottom Line: Copyright & Back-to-Top */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="text-xs text-zinc-400 font-mono text-center sm:text-left">
            © {currentYear} Honey Kumar. Built for S&AI Open-Source Excellence.
          </div>

          <button
            onClick={scrollToTop}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-zinc-300 hover:text-white text-xs font-mono transition-all cursor-pointer"
          >
            <span>Back to Top</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>

      </div>
    </footer>
  );
};
