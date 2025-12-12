// components/aboutme.tsx
'use client';

import React from 'react';

export default function AboutMe() {
  return (
    <section id="about" className="py-20 px-4 md:px-8 bg-gray-50">
      <div className="max-w-4xl mx-auto text-center">
        <h2 className="text-3xl md:text-4xl font-extrabold mb-4">About Me</h2>
        <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
          Halo! Saya Jovan — front-end developer yang menyukai antarmuka yang bersih, aksesibilitas,
          dan performa. Saya bekerja dengan React, Next.js, TypeScript, dan Tailwind CSS untuk membuat
          pengalaman web yang cepat dan menyenangkan.
        </p>
      </div>
    </section>
  );
}
