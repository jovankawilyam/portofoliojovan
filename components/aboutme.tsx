// components/AboutMe.tsx
'use client';

import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Code, LayoutGrid, Zap, TrendingUp, Cpu } from 'lucide-react';
import PixelTransition from './PixelTransition';
import ScrollStack, { ScrollStackItem } from './ScrollStack';

// Tipe Data Skill
interface Skill {
  icon: React.ElementType;
  title: string;
  description: string;
  color: string;
}

// Data Keahlian
const skills: Skill[] = [
  {
    icon: Code,
    title: 'Front-End Development',
    description: 'Membangun UI modern dengan Next.js, React, Tailwind, dan komponen interaktif.',
    color: '#4F46E5',
  },
  {
    icon: Cpu,
    title: 'Data Analysis',
    description: 'Mengolah data, visualisasi, dan insight menggunakan Python & Power BI.',
    color: '#14B8A6',
  },
  {
    icon: LayoutGrid,
    title: 'UI/UX Design',
    description: 'Menggabungkan kreativitas dan kegunaan untuk membuat desain yang nyaman.',
    color: '#F59E0B',
  },
  {
    icon: TrendingUp,
    title: 'Problem Solving',
    description: 'Memecahkan masalah dengan pendekatan analitis dan solusi terukur.',
    color: '#EF4444',
  },
  {
    icon: Zap,
    title: 'Productivity',
    description: 'Mengoptimalkan workflow dengan AI dan otomatisasi.',
    color: '#A855F7',
  },
];

export default function AboutMe() {
  return (
    <section id="about" className="py-20 px-4 md:px-8 bg-muted/20">
      <div className="max-w-7xl mx-auto">
        
        {/* Judul */}
        <div className="text-center mb-12">
          <p className="text-lg font-semibold text-primary">TENTANG SAYA</p>
          <h2 className="text-4xl md:text-5xl font-extrabold tracking-tight mt-2">
            Mengubah Ide Menjadi Pengalaman Digital
          </h2>
        </div>

        {/* Grid utama */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 mb-16 items-start">

          {/* Kolom Kiri */}
          <div className="lg:col-span-2 space-y-6 text-lg text-muted-foreground">
            <p className="font-semibold text-xl text-foreground">
              Hi! I’m Jovanka Wilyam Muzaki, an active Information Systems student at Institut
              Bisnis dan Informatika Kesatuan (IBIK) Bogor. I’m passionate about exploring Data
              Science and Web Development, combining analytical thinking with creativity to build
              impactful digital solutions.
            </p>
            <p>
              I have hands-on experience as a Front-End Developer and Data Analyst. I’m known for
              adaptability, leadership, and collaboration, proven through my role as Head of Human
              Resource Development Bureau in HMSI.
            </p>
            <p>
              I love challenges — solving data-driven problems, designing smooth UI/UX, and building
              projects that empower communities.
            </p>
          </div>

          {/* Kolom Kanan */}
          <div className="w-full h-[330px] rounded-xl overflow-hidden shadow-lg">
            <PixelTransition
              firstContent={
                <div className="w-full h-full">
                  <img
                    src="/profile.jpeg"
                    alt="profile"
                    className="w-full h-full object-cover rounded-xl"
                  />
                </div>
              }
              secondContent={
                <div className="w-full h-full grid place-items-center bg-[#111]">
                  <p className="font-black text-5xl text-white">Meow!</p>
                </div>
              }
              gridSize={12}
              pixelColor="#ffffff"
              once={false}
              animationStepDuration={0.4}
              className="custom-pixel-card h-full"
            />
          </div>

        </div>

        {/* ScrollStack Section */}
       <ScrollStack>
  <ScrollStackItem>
    <h2>Card 1</h2>
    <p>This is the first card in the stack</p>
  </ScrollStackItem>
  <ScrollStackItem>
    <h2>Card 2</h2>
    <p>This is the second card in the stack</p>
  </ScrollStackItem>
  <ScrollStackItem>
    <h2>Card 3</h2>
    <p>This is the third card in the stack</p>
  </ScrollStackItem>
</ScrollStack>
c



        {/* Grid Keahlian */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-12">
          {skills.map((skill, index) => (
            <Card
              key={index}
              className="shadow-lg hover:shadow-xl transition-shadow duration-300 p-4"
            >
              <CardHeader className="flex flex-row items-center space-x-4 pb-2">
                <skill.icon className="w-8 h-8 text-primary" />
                <CardTitle className="text-xl font-bold">{skill.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-base text-muted-foreground">
                  {skill.description}
                </CardDescription>
              </CardContent>
            </Card>
          ))}
        </div>

      </div>
    </section>
  );
}
