// components/projects-section.tsx
 'use client';

import React from 'react';
import Image from 'next/image';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ExternalLink, Github, ArrowRight } from 'lucide-react';

interface Project {
  title: string;
  description: string;
  technologies: string[];
  image?: string;
  liveUrl?: string;
  githubUrl?: string;
  featured?: boolean;
}

const projects: Project[] = [
  {
    title: "E-Commerce Platform",
    description: "Modern e-commerce platform with cart, checkout, and payment integration. Built with Next.js 14 and Stripe.",
    technologies: ["Next.js", "TypeScript", "Tailwind CSS", "Stripe", "Prisma"],
    image: "IMG_7892.mov",
    liveUrl: "https://example.com",
    githubUrl: "https://github.com/AlfitoDW",
    featured: true
  },
  {
    title: "Task Management App",
    description: "Collaborative task management application with real-time updates and drag-drop functionality.",
    technologies: ["React", "Node.js", "Socket.io", "MongoDB"],
    image: "handtracking1.png",
    liveUrl: "https://example.com",
    githubUrl: "https://github.com",
    featured: true
  },
  {
    title: "Pendaftaran SYSFORNATION.",
    description: "Seminar registration is the process by which participants register their identity in order to participate in the seminar.",
    technologies: ["Vue.js", "Chart.js", "Weather API", "Vite"],
    image: "pendaftaran.png",
    liveUrl: "https://example.com",
    githubUrl: "https://github.com"
  },
  {
    title: "Portfolio Website",
    description: "Responsive portfolio website with smooth animations and dark mode support.",
    technologies: ["Next.js", "Framer Motion", "Tailwind CSS", "TypeScript"],
    image: "Portfolio.png",
    liveUrl: "https://example.com",
    githubUrl: "https://github.com"
  }
];

export default function ProjectsSection() {
  const isVideo = (src?: string) => !!src && /\.(mp4|webm|mov|ogg)$/i.test(src);

  return (
    <section id="projects" className="py-24 px-4 md:px-8 relative">
      {/* Background gradient orbs */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-1/2 -left-32 w-96 h-96 bg-primary/10 rounded-full mix-blend-multiply filter blur-3xl opacity-50"></div>
        <div className="absolute -bottom-16 right-1/3 w-96 h-96 bg-blue-500/10 rounded-full mix-blend-multiply filter blur-3xl opacity-50"></div>
      </div>

      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="flex items-center justify-center gap-2 mb-4">
            <div className="h-px w-8 bg-primary" />
            <p className="text-lg font-semibold text-primary">PORTFOLIO</p>
            <div className="h-px w-8 bg-primary" />
          </div>

          <h2 className="text-4xl md:text-5xl font-extrabold tracking-tight mb-4 text-white">
            Featured Projects
          </h2>

          <p className="text-xl text-slate-200 max-w-2xl mx-auto">
            Berikut adalah beberapa proyek yang telah saya kerjakan, menunjukkan kemampuan teknis dan kreativitas saya.
          </p>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
          {projects.map((project, index) => (
            <Card 
              key={index} 
              className={`group overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 cursor-pointer hover:border-primary/50 ${
                project.featured ? 'border-primary/30' : 'border-primary/10'
              }`}
            >
              {/* Project Image */}
              <div className="h-72 md:h-80 lg:h-100 bg-linear-to-br from-primary/20 to-blue-500/20 flex items-center justify-center relative overflow-hidden group">
                {project.image && isVideo(project.image) ? (
                  <video
                    src={`/${project.image}`}
                    className="absolute inset-0 w-full h-full object-cover"
                    autoPlay
                    muted
                    loop
                    playsInline
                    controls
                  />
                ) : project.image ? (
                  <div className="absolute inset-0">
                    <Image
                      src={`/${project.image}`}
                      alt={project.title}
                      fill
                      className="object-cover"
                    />
                  </div>
                ) : (
                  <div className="w-20 h-20 bg-linear-to-br from-primary/40 to-purple-500/40 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                    <span className="text-3xl font-bold text-primary">{project.image || '—'}</span>
                  </div>
                )}

                <div className="absolute inset-0 bg-linear-to-t from-primary/20 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </div>

              <CardHeader className="pb-2">
                <div className="flex items-center justify-between mb-2">
                  <CardTitle className="text-xl font-bold text-grey group-hover:text-primary transition-colors duration-300">
                    {project.title}
                  </CardTitle>

                  {project.featured && (
                    <span className="text-xs bg-linear-to-r from-primary/50 to-purple-500/50 text-white px-2.5 py-1 rounded-full font-medium animate-pulse">
                      Featured
                    </span>
                  )}
                </div>

                <CardDescription className="text-base text-black-200">
                  {project.description}
                </CardDescription>
              </CardHeader>

              <CardContent className="space-y-4">
                {/* Technologies */}
                <div className="flex flex-wrap gap-2">
                  {project.technologies.map((tech, techIndex) => (
                    <span 
                      key={techIndex}
                      className="text-xs bg-primary/10 text-black-200 px-2.5 py-1 rounded-md border border-primary/20 hover:border-primary/50 transition-colors duration-300 font-medium"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Action Buttons */}
                <div className="flex gap-3 pt-2">
                  {project.liveUrl && (
                    <Button asChild size="sm" className="gap-2 flex-1 bg-linear-to-r from-primary to-primary/80 hover:from-primary/90 hover:to-primary shadow-md hover:shadow-primary/50 transition-all duration-300">
                      <a href={project.liveUrl} target="_blank" rel="noreferrer">
                        <ExternalLink className="w-4 h-4" />
                        Live Demo
                      </a>
                    </Button>
                  )}

                  {project.githubUrl && (
                    <Button asChild variant="outline" size="sm" className="gap-2 flex-1 border-primary/30 hover:border-primary hover:bg-primary/5 transition-all duration-300">
                      <a href={project.githubUrl} target="_blank" rel="noreferrer">
                        <Github className="w-4 h-4" />
                        Code
                      </a>
                    </Button>
                  )}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Call to Action */}
        <div className="text-center">
          <Button 
            variant="outline" 
            size="lg" 
            className="gap-2 border-primary/50 hover:border-primary hover:bg-primary/5 group transition-all duration-300"
          >
            View All Projects
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-300" />
          </Button>
        </div>
      </div>
    </section>
  );
}
