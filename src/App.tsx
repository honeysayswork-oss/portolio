import React, { useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import { CyberBootloader } from './components/CyberBootloader';
import { ParticleCanvas } from './components/ParticleCanvas';
import { CustomCursor } from './components/CustomCursor';
import { ScrollProgress } from './components/ScrollProgress';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { KineticTicker } from './components/KineticTicker';
import { About } from './components/About';
import { Skills } from './components/Skills';
import { SaiContributions } from './components/SaiContributions';
import { GenieProjects } from './components/GenieProjects';
import { Experience } from './components/Experience';
import { Services } from './components/Services';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { ResumeModal } from './components/ResumeModal';

export const App: React.FC = () => {
  const [isBooting, setIsBooting] = useState(true);
  const [isResumeOpen, setIsResumeOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[#08090C] text-white selection:bg-blue-500 selection:text-white font-sans antialiased overflow-x-hidden relative">
      {/* Cinematic Cyber Bootloader */}
      <AnimatePresence>
        {isBooting && (
          <CyberBootloader onComplete={() => setIsBooting(false)} />
        )}
      </AnimatePresence>

      {/* WebGL / Canvas Particle Constellation Backdrop */}
      <ParticleCanvas />

      {/* Custom Magnetic Cursor & Glow Follower (Desktop) */}
      <CustomCursor />

      {/* Top Scroll Progress Spring Bar */}
      <ScrollProgress />

      {/* Floating Glass Navbar with SFX Toggle */}
      <Navbar onOpenResume={() => setIsResumeOpen(true)} />

      {/* Main Content Sections */}
      <main className="relative z-10">
        <Hero />
        
        {/* Kinetic Ticker #1 */}
        <KineticTicker direction="left" />

        <About onOpenResume={() => setIsResumeOpen(true)} />
        <Skills />
        
        <SaiContributions />
        
        {/* Kinetic Ticker #2 (Reverse) */}
        <KineticTicker direction="right" className="border-t-0" />

        <GenieProjects />
        <Experience />
        <Services />
        <Contact />
      </main>

      {/* Footer */}
      <Footer />

      {/* Curriculum Vitae & Printable Resume Modal */}
      <ResumeModal
        isOpen={isResumeOpen}
        onClose={() => setIsResumeOpen(false)}
      />
    </div>
  );
};

export default App;
