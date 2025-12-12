// components/hero-section.tsx
'use client';

import React, { useEffect, useState } from 'react';
import { Button } from '@/components/ui/button';
import { ChevronDown, Download, Github, Mail } from 'lucide-react';
import Image from "next/image";

export default function HeroSection() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    // Use a small delay to ensure component is mounted
    const timer = setTimeout(() => setIsVisible(true), 50);
    return () => clearTimeout(timer);
  }, []);

  const scrollToAbout = () => {
    document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="min-h-screen flex items-center justify-center px-4 relative overflow-hidden">
      {/* Animated gradient background */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-20 left-10 w-72 h-72 bg-primary/20 rounded-full mix-blend-multiply filter blur-3xl animate-pulse"></div>
        <div className="absolute -bottom-8 right-10 w-72 h-72 bg-blue-500/20 rounded-full mix-blend-multiply filter blur-3xl animate-pulse" style={{ animationDelay: '2s' }}></div>
      </div>

      <div className={`max-w-4xl mx-auto text-center transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
        {/* Avatar/Profile Picture with glow effect */}
        <div className={`mb-8 flex justify-center transform transition-all duration-1000 ${isVisible ? 'scale-100 opacity-100' : 'scale-95 opacity-0'}`}>
          <div className="relative w-32 h-32 group">
            {/* Glow ring */}
            <div className="absolute -inset-4 bg-linear-to-r from-primary via-purple-500 to-primary rounded-full blur-lg group-hover:blur-xl transition-all duration-300 opacity-75 group-hover:opacity-100 animate-pulse"></div>
            {/* Avatar container */}
            <div className="relative w-full h-full rounded-full bg-linear-to-br from-primary/30 to-primary/10 flex items-center justify-center border-2 border-primary/50 overflow-hidden shadow-2xl group-hover:shadow-primary/50 transition-shadow duration-300">
              <Image
                src="/Logo.png"
                alt="Profile photo"
                width={128}
                height={128}
                className="object-cover w-full h-full group-hover:scale-110 transition-transform duration-300"
                priority
              />
            </div>
          </div>
        </div>
        
        {/* Main Headline with staggered animation */}
        <h1 className={`text-5xl md:text-7xl font-bold tracking-tight mb-6 bg-linear-to-r from-foreground via-primary to-foreground bg-clip-text text-transparent transform transition-all duration-1000 delay-100 ${isVisible ? 'scale-100 opacity-100' : 'scale-95 opacity-0'}`}>
          Hi, I&apos;m <span className="text-primary">Jovanka Wilyam</span>
        </h1>
        
        {/* Subtitle with smooth fade */}
        <p className={`text-lg md:text-xl text-muted-foreground mb-8 max-w-2xl mx-auto leading-relaxed transform transition-all duration-1000 delay-200 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'}`}>
          Passionate <span className="font-semibold text-foreground">Front-end Developer</span> crafting beautiful and performant web experiences with <span className="font-semibold text-primary">React</span>, <span className="font-semibold text-primary">Next.js</span>, and modern technologies
        </p>
        
        {/* CTAs with hover effects */}
        <div className={`flex flex-col sm:flex-row gap-4 justify-center items-center mb-16 transform transition-all duration-1000 delay-300 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'}`}>
          <Button 
            size="lg" 
            className="gap-2 group bg-linear-to-r from-primary to-primary/80 hover:from-primary/90 hover:to-primary shadow-lg hover:shadow-primary/50 transition-all duration-300" 
            onClick={scrollToAbout}
          >
            View My Work
            <ChevronDown className="w-4 h-4 group-hover:translate-y-1 transition-transform duration-300" />
          </Button>
          
          {/* Download CV Button */}
          <Button 
            asChild 
            variant="outline" 
            size="lg" 
            className="gap-2 group border-primary/50 hover:border-primary hover:bg-primary/5 transition-all duration-300"
          >
            <a href="/resume.pdf" download="Jovan_CV.pdf">
              <Download className="w-4 h-4 group-hover:scale-110 transition-transform duration-300" />
              Download CV
            </a>
          </Button>
        </div>
        
        {/* Social Links with enhanced styling */}
        <div className={`flex justify-center gap-6 transform transition-all duration-1000 delay-500 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'}`}>
          <a 
            href="https://github.com/jovankawilyam" 
            className="p-3 rounded-full bg-primary/10 hover:bg-primary/20 text-foreground hover:text-primary transition-all duration-300 group border border-primary/30 hover:border-primary group-hover:scale-110"
            aria-label="GitHub"
          >
            <Github className="w-6 h-6 group-hover:rotate-12 transition-transform duration-300" />
          </a>
          <a 
            href="mailto:jovankamuzaki1@gmail.com" 
            className="p-3 rounded-full bg-primary/10 hover:bg-primary/20 text-foreground hover:text-primary transition-all duration-300 group border border-primary/30 hover:border-primary group-hover:scale-110"
            aria-label="Email"
          >
            <Mail className="w-6 h-6 group-hover:rotate-12 transition-transform duration-300" />
          </a>
        </div>

        {/* Scroll indicator */}
        <div className={`mt-16 flex justify-center animate-bounce transform transition-all duration-1000 delay-700 ${isVisible ? 'opacity-100' : 'opacity-0'}`}>
          <button 
            onClick={scrollToAbout}
            className="p-2 rounded-full border border-primary/30 hover:border-primary hover:bg-primary/10 transition-all duration-300"
            aria-label="Scroll to projects"
          >
            <ChevronDown className="w-5 h-5 text-primary" />
          </button>
        </div>
      </div>
    </section>
  );
}
