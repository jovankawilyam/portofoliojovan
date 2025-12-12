// components/AboutMe.tsx
'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import Image from 'next/image';
import { Code, LayoutGrid, Zap, TrendingUp, Cpu, Sparkles } from 'lucide-react';
import { useEffect, useState } from 'react';

// 1. Tipe Data untuk Keahlian (TypeScript)
interface Skill {
  icon: React.ElementType;
  title: string;
  description: string;
  color: string;
}

// 2. Data Keahlian Anda
const skills: Skill[] = [
  {
    icon: LayoutGrid,
    title: 'Modern UI/UX',
    description: 'Fokus pada desain yang responsif, minimalis, dan mudah digunakan (clean code) menggunakan Tailwind CSS dan Shadcn/ui.',
    color: 'from-blue-500/20 to-cyan-500/20',
  },
  {
    icon: Code,
    title: 'Core Technology',
    description: 'Menguasai Next.js, React, dan TypeScript untuk membangun aplikasi web yang scalable dan tipe-aman.',
    color: 'from-purple-500/20 to-pink-500/20',
  },
  {
    icon: Zap,
    title: 'Optimasi Performa',
    description: 'Menerapkan teknik optimasi Next.js (SSR/SSG) untuk memastikan website dimuat dengan sangat cepat.',
    color: 'from-yellow-500/20 to-orange-500/20',
  },
  {
    icon: TrendingUp,
    title: 'Interaksi & Animasi',
    description: 'Menciptakan pengalaman pengguna yang menarik dengan animasi kustom menggunakan GSAP dan Framer Motion.',
    color: 'from-green-500/20 to-emerald-500/20',
  },
  {
    icon: Cpu,
    title: 'Integrasi API',
    description: 'Berpengalaman dalam integrasi RESTful API dan GraphQL untuk menghubungkan Front-end dengan layanan Back-end.',
    color: 'from-red-500/20 to-rose-500/20',
  },
];

export default function AboutMe() {
  return (
    <section id="about" className="py-20 px-4 md:px-8 bg-muted/20">
      <div className="max-w-7xl mx-auto">
        {/* Judul Bagian */}
        <div className="text-center mb-12">
          <p className="text-lg font-semibold text-primary">TENTANG SAYA</p>
          <h2 className="text-4xl md:text-5xl font-extrabold tracking-tight mt-2">
            Mengubah Ide Menjadi Pengalaman Digital
          </h2>
        </div>

        {/* Konten Utama (Deskripsi Diri & Foto/CV) */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 mb-16 items-start">
          
          {/* Kolom Kiri: Deskripsi Diri */}
          <div className="lg:col-span-2 space-y-6 text-lg text-muted-foreground">
            <p className="font-semibold text-xl text-foreground">
              Hi! I’m Jovanka Wilyam Muzaki, an active Information Systems student at Institut Bisnis dan Informatika Kesatuan (IBIK) Bogor. I’m passionate about exploring the world of Data Science and Web Development, combining analytical thinking with creativity to build meaningful digital solutions.
            </p>
            <p>
              I have hands-on experience as a Front-End Developer in a website project and as a Data Analyst during a Data Science Bootcamp. Beyond technical skills, I’m known for my strong adaptability, leadership, and team collaboration, proven through my active roles in the Himpunan Mahasiswa Sistem Informasi as Head of the Human Resource Development Bureau.
            </p>
            <p>
              I love taking on challenges that help me grow — whether it’s solving data-driven problems, creating user-friendly interfaces, or developing community projects that make an impact.
            </p>
            {/* Tambahkan tombol atau link CV di sini jika perlu */}
          </div>

          {/* Kolom Kanan: Foto (gunakan Next.js Image) */}
          <div className="flex justify-center lg:justify-end">
            {/* Place a profile image at public/profile.jpg for this to show up.
                If you don't have one yet, add your image to `public/profile.jpg`.
                The Image component below uses a fixed size and rounded styling. */}
            <div className="w-full max-w-sm h-80 rounded-xl overflow-hidden shadow-2xl">
              <Image
                src="/profile.jpeg"
                alt="Jovan Photo"
                width={350}
                height={350}
                className="w-full h-80 object-cover"
                priority={true}
              />
            </div>
          </div>
        </div>

        {/* Bagian Keahlian Teknis (Grid Card) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skills.map((skill, index) => (
            // Menggunakan Komponen Card dari shadcn/ui
            <Card key={index} className="shadow-lg hover:shadow-xl transition-shadow duration-300">
              <CardHeader className="flex flex-row items-center space-x-4 pb-2">
                {/* Menampilkan Ikon */}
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