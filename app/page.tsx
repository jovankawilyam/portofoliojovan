// app/page.tsx
import HeroSection from '@/components/hero-section';
import AboutMe from '@/components/aboutme';
import ProjectsSection from '@/components/projects-section';
import ContactSection from '@/components/ui/contact-section';
import React from 'react';
import LightRays from '@/components/LightRays';


export default function Home() {
  return (
    <main className="relative flex min-h-screen flex-col bg-black text-slate-900">
      {/* Background Light Rays */}
      <div className="fixed inset-0 w-full h-full pointer-events-none z-0">
        <LightRays />
      </div>

      {/* Content */}
      <div className="relative z-10 flex-1 flex flex-col">
        <HeroSection />
        <AboutMe />
        <ProjectsSection />
        <ContactSection />
      </div>
    </main>
  );
}
