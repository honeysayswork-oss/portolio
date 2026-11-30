import React, { useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import { CyberBootloader } from './components/CyberBootloader';
import { ParticleCanvas } from './components/ParticleCanvas';
import { CustomCursor } from './components/CustomCursor';
import { ScrollProgress } from './components/ScrollProgress';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { GenieProjects } from './components/GenieProjects';
import { AfterHoney } from './components/AfterHoney';
import { SaiContributions } from './components/SaiContributions';
import { EngineeringRules } from './components/EngineeringRules';
import { HoneyClimaxFooter } from './components/HoneyClimaxFooter';
import { ResumeModal } from './components/ResumeModal';

export const App: React.FC = () => {
  const [isBooting, setIsBooting] = useState(false);
  const [isResumeOpen, setIsResumeOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[#000000] text-[#F4F1EE] selection:bg-[#F44849] selection:text-black font-sans antialiased overflow-x-hidden relative">
      {/* Cinematic Cyber Bootloader */}
      <AnimatePresence>
        {isBooting && (
          <CyberBootloader onComplete={() => setIsBooting(false)} />
        )}
      </AnimatePresence>

      {/* Subtle WebGL / Canvas Particle Constellation Backdrop */}
      <ParticleCanvas />

      {/* Custom Magnetic Cursor & Glow Follower (Desktop) */}
      <CustomCursor />

      {/* Top Scroll Progress Spring Bar */}
      <ScrollProgress />

      {/* withhoney.com Style Minimal Top Bar */}
      <Navbar onOpenResume={() => setIsResumeOpen(true)} />

      {/* Main Content Sections Structured [ 01 / 07 ] through [ 07 / 07 ] */}
      <main className="relative z-10">
        {/* [ 01 / 07 ] Hero with 3D Core Sculpture, Two-Tone Typography & Cyber Shell */}
        <Hero />

        {/* [ 02 / 07 ] Editorial About & Telemetry */}
        <About onOpenResume={() => setIsResumeOpen(true)} />

        {/* [ 03 / 07 ] Featured Builds: Kilari, Pulsar AI, Tripmate, S&AI with Real PNG Logos */}
        <GenieProjects />

        {/* [ 04 / 07 ] Sticky "BEFORE // HONEY©" -> "AFTER // HONEY©" Transition & Frosted Cards */}
        <AfterHoney />

        {/* [ 05 / 07 ] S&AI 10/10 Course Pull Requests with Incognito Links */}
        <SaiContributions />

        {/* [ 06 / 07 ] Engineering Manifesto // Pool Rules */}
        <EngineeringRules />
      </main>

      {/* [ 07 / 07 ] The Coral-Red Climax FAQ, 50/50 Split CTA & Giant Lowercase "honey" Wordmark */}
      <HoneyClimaxFooter />

      {/* Curriculum Vitae & Printable Resume Modal */}
      <ResumeModal
        isOpen={isResumeOpen}
        onClose={() => setIsResumeOpen(false)}
      />
    </div>
  );
};

export default App;
