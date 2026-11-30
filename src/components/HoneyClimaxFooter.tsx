import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUp, Github, Linkedin, Instagram, Mail, Copy, Check, Send, CheckCircle2 } from 'lucide-react';
import { sound } from '../utils/audio';

export const HoneyClimaxFooter: React.FC = () => {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success'>('idle');
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText('honeysayswork@gmail.com');
    sound.playSuccess();
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2000);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.email.trim() || !formData.message.trim()) return;

    setStatus('submitting');
    setTimeout(() => {
      sound.playSuccess();
      setStatus('success');
      const subject = encodeURIComponent(`[Inquiry via Portfolio] From ${formData.name}`);
      const body = encodeURIComponent(`Hi Honey,\n\nName: ${formData.name} (${formData.email})\n\n${formData.message}`);
      window.location.href = `mailto:honeysayswork@gmail.com?subject=${subject}&body=${body}`;
    }, 600);
  };

  const scrollToTop = () => {
    sound.playClick();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const faqs = [
    {
      num: "001",
      question: "Who is Honey Kumar?",
      answer: "Undergraduate software developer at Newton School of Technology (NST ADYPU) specializing in low-level C++ systems, invariant contract verification, and modern full-stack web applications."
    },
    {
      num: "002",
      question: "Can all 10 S&AI PRs be verified in Incognito mode?",
      answer: "Yes, 100%. Every single pull request (#42 through #51 on S-AI-Projects/C-Plus-Plus) is publicly accessible without GitHub authentication, authored under @honeysayswork-oss with all tests passing."
    },
    {
      num: "003",
      question: "What production projects have you built?",
      answer: "Kilari (peer-to-peer EV smart charging network with IoT metering), Pulsar AI (space-themed Groq streaming AI chat bot with canvas particle physics), and Tripmate (AI-powered travel companion with Guardian safety protocols)."
    },
    {
      num: "004",
      question: "How do we collaborate or hire?",
      answer: "Send an inquiry directly to honeysayswork@gmail.com, fill out the transmission form below, or reach out on LinkedIn. Open to high-impact software engineering roles and open-source contributions."
    }
  ];

  return (
    <footer id="contact" className="relative bg-[#000000] text-white pt-16 overflow-hidden">
      
      {/* =========================================================================
          THE CORAL RED CLIMAX PANEL (Exact withhoney.com Style!)
          ========================================================================= */}
      <div className="bg-[#F44849] text-black rounded-t-[40px] sm:rounded-t-[56px] pt-12 pb-20 px-4 sm:px-8 lg:px-12 relative shadow-2xl">
        
        {/* Top Hairline Header Rule */}
        <div className="max-w-7xl mx-auto flex items-center justify-between py-3 border-b border-black/20 text-xs font-mono font-bold tracking-wider mb-14">
          <span>[ 07 / 07 ]</span>
          <span className="uppercase tracking-widest">FAQ &amp; COLLABORATION</span>
        </div>

        <div className="max-w-7xl mx-auto">
          
          {/* Monumental Headline */}
          <div className="max-w-3xl mb-16">
            <h2 className="text-4xl sm:text-6xl md:text-7xl font-bold tracking-tight text-black leading-none font-sans">
              You've got questions. <br />
              <span className="opacity-90">Honey's got answers.</span>
            </h2>
          </div>

          {/* 4 Numbered FAQs */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 sm:gap-14 mb-20">
            {faqs.map((faq) => (
              <div key={faq.num} className="space-y-3">
                <span className="inline-block px-2.5 py-1 rounded bg-black text-[#F44849] font-mono text-xs font-bold tracking-wider">
                  {faq.num}
                </span>
                <h3 className="text-xl sm:text-2xl font-bold tracking-tight text-black">
                  {faq.question}
                </h3>
                <p className="text-sm sm:text-base text-black/80 font-medium leading-relaxed max-w-xl">
                  {faq.answer}
                </p>
              </div>
            ))}
          </div>

          {/* Transmission Message Box Inside Coral Container */}
          <div className="rounded-3xl bg-black text-white p-7 sm:p-10 max-w-3xl shadow-2xl border border-white/10">
            <div className="flex items-center justify-between border-b border-white/10 pb-4 mb-6">
              <span className="font-mono text-xs text-[#FF4C24] uppercase tracking-widest flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-[#FF4C24] animate-ping" />
                TRANSMISSION CHANNEL // DIRECT ACCESS
              </span>
              <button
                onClick={handleCopyEmail}
                onMouseEnter={() => sound.playHover()}
                className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-white/10 hover:bg-white/20 text-xs font-mono text-zinc-300 hover:text-white transition-colors cursor-pointer"
              >
                {copiedEmail ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copiedEmail ? 'Copied' : 'Copy Email'}</span>
              </button>
            </div>

            {status === 'success' ? (
              <div className="text-center py-6 space-y-2">
                <CheckCircle2 className="w-10 h-10 text-emerald-400 mx-auto" />
                <h4 className="text-lg font-bold text-white">Transmission Prepared</h4>
                <p className="text-xs text-zinc-400">Email draft created for honeysayswork@gmail.com</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[11px] font-mono text-zinc-400 uppercase mb-1">Full Name *</label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="Jane Doe"
                      className="w-full bg-[#151515] border border-white/15 rounded-xl px-4 py-2.5 text-xs text-white placeholder-zinc-500 focus:outline-none focus:border-[#FF4C24] transition-colors"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-mono text-zinc-400 uppercase mb-1">Email Address *</label>
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="jane@company.com"
                      className="w-full bg-[#151515] border border-white/15 rounded-xl px-4 py-2.5 text-xs text-white placeholder-zinc-500 focus:outline-none focus:border-[#FF4C24] transition-colors"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[11px] font-mono text-zinc-400 uppercase mb-1">Message *</label>
                  <textarea
                    required
                    rows={3}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="Tell Honey about your engineering opportunity or project..."
                    className="w-full bg-[#151515] border border-white/15 rounded-xl px-4 py-2.5 text-xs text-white placeholder-zinc-500 focus:outline-none focus:border-[#FF4C24] transition-colors resize-none"
                  />
                </div>

                <button
                  type="submit"
                  onMouseEnter={() => sound.playHover()}
                  className="w-full py-3 rounded-xl bg-[#F44849] hover:bg-[#FF4C24] text-black font-bold font-mono text-xs uppercase tracking-wider transition-all shadow-lg hover:shadow-[#F44849]/30 cursor-pointer"
                >
                  {status === 'submitting' ? 'Transmitting...' : 'Send Message To Honey ↗'}
                </button>
              </form>
            )}
          </div>

        </div>
      </div>

      {/* =========================================================================
          BRUTALIST 50/50 SPLIT CTA BAR (Exact withhoney.com Style!)
          ========================================================================= */}
      <div className="grid grid-cols-1 md:grid-cols-2 border-y border-white/10 select-none">
        <div className="bg-black text-[#F4F1EE] p-6 sm:p-10 flex items-center justify-center text-center border-b md:border-b-0 md:border-r border-white/10 font-sans font-bold text-xl sm:text-2xl md:text-3xl tracking-tight uppercase">
          WHERE DO I REACH OUT?
        </div>
        <a
          href="mailto:honeysayswork@gmail.com"
          onMouseEnter={() => sound.playHover()}
          onClick={() => sound.playSuccess()}
          className="bg-white hover:bg-[#F4F1EE] text-black p-6 sm:p-10 flex items-center justify-center text-center font-sans font-bold text-xl sm:text-2xl md:text-3xl tracking-tight uppercase transition-colors cursor-pointer group"
        >
          <span>HONEYSAYSWORK@GMAIL.COM</span>
          <span className="ml-3 font-mono text-xl sm:text-2xl group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform">↗ ↗ ↗</span>
        </a>
      </div>

      {/* =========================================================================
          GIANT CROPPED LOWERCASE "honey" WORDMARK FOOTER (Exact withhoney.com Style!)
          ========================================================================= */}
      <div className="bg-[#000000] pt-14 pb-0 relative overflow-hidden text-center">
        
        {/* Social and Metadata Links */}
        <div className="max-w-7xl mx-auto px-4 flex flex-wrap items-center justify-between gap-4 mb-10 text-xs font-mono text-[#6B6B6B]">
          <div className="flex items-center gap-6">
            <a 
              href="https://github.com/honeysayswork-oss" 
              target="_blank" 
              rel="noopener noreferrer" 
              onMouseEnter={() => sound.playHover()}
              className="hover:text-white transition-colors flex items-center gap-1.5"
            >
              <Github className="w-3.5 h-3.5" /> GITHUB
            </a>
            <a 
              href="https://www.linkedin.com/in/honey-kumar-87ba15395/" 
              target="_blank" 
              rel="noopener noreferrer" 
              onMouseEnter={() => sound.playHover()}
              className="hover:text-white transition-colors flex items-center gap-1.5"
            >
              <Linkedin className="w-3.5 h-3.5" /> LINKEDIN
            </a>
            <a 
              href="https://www.instagram.com/honeybun.hi/" 
              target="_blank" 
              rel="noopener noreferrer" 
              onMouseEnter={() => sound.playHover()}
              className="hover:text-white transition-colors flex items-center gap-1.5"
            >
              <Instagram className="w-3.5 h-3.5" /> INSTAGRAM
            </a>
          </div>

          <div className="flex items-center gap-6">
            <span>URN: e26b07f0717 · NST ADYPU</span>
            <button
              onClick={scrollToTop}
              onMouseEnter={() => sound.playHover()}
              className="text-white hover:text-[#FF4C24] transition-colors flex items-center gap-1 cursor-pointer"
            >
              <span>BACK TO TOP</span>
              <ArrowUp className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* Massive Edge-to-Edge Lowercase Cropped Wordmark */}
        <div className="select-none pointer-events-none leading-none -mb-8 sm:-mb-14 md:-mb-20">
          <span className="font-sans font-black tracking-tighter text-white block text-[26vw] leading-[0.75] opacity-95">
            honey
          </span>
        </div>

      </div>

    </footer>
  );
};
