'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';

export default function Navbar() {
  return (
    <header className="w-full border-b border-border bg-transparent backdrop-blur-sm">
      <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="relative w-10 h-10 rounded-full overflow-hidden bg-primary/10 flex items-center justify-center">
            <Image src="/profile.jpeg" alt="logo" width={40} height={40} className="object-cover" />
          </div>
          <Link href="#" className="font-bold text-lg text-foreground">Jovanka</Link>
        </div>

        <nav className="hidden md:flex items-center gap-6 text-sm">
          <a href="#about" className="hover:text-primary transition-colors">About</a>
          <a href="#projects" className="hover:text-primary transition-colors">Projects</a>
          <a href="#contact" className="hover:text-primary transition-colors">Contact</a>
          <a href="/resume.pdf" download className="ml-4 px-3 py-1 rounded-md border border-primary/20 text-sm hover:bg-primary/5 transition">Download CV</a>
        </nav>
      </div>
    </header>
  );
}
