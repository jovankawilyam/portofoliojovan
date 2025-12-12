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
    title: "Hand Tracking",
    description: "Hand tracking is a technology that allows a computer or AI system to detect and track the position and movements of a human hand in real-time.",
    technologies: ["HTML", "CSS", "JavaScript",],
    image: "handtracking1.png", // dari public/profile.jpeg
    liveUrl: "https://hand-tracking-beige.vercel.app/",
    githubUrl: "https://github.com/jovankawilyam/Hand-Tracking.git",
    featured: true
  },
  {
    title: "Sleep Detected",
    description: "Sleep detection is a system used to determine whether someone is asleep, drowsy, or awake using sensors or cameras.",
    technologies: ["HTML", "CSS", "JavaScript",],
    image: "sleepdetected.png",
    liveUrl: "https://sleep-detect.vercel.app/",
    githubUrl: "https://github.com/jovankawilyam/Sleep-Detect.git",
    featured: true
  },
  {
    title: "Pendaftaran SYSFORNATION.",
    description: "Seminar registration is the process by which participants register and register their identity in order to participate in the seminar.",
    technologies: ["HTML", "CSS", "JavaScript",],
    image: "pendaftaran.png",
    liveUrl: "https://pendaftaransysfornation.vercel.app/",
    githubUrl: "https://github.com/jovankawilyam/Pendaftaran.git"
  },
  {
    title: "Portfolio Website",
    description: "Responsive portfolio website with smooth animations and dark mode support.",
    technologies: ["HTML", "CSS", "JavaScript",],
    image: "Portfolio.png",
    liveUrl: "https://portfolio-ten-dun-66.vercel.app/",
    githubUrl: "https://github.com/jovankawilyam/Portfolio.git"
  }
];

export default function ProjectsSection() {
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

          <h2 className="text-4xl md:text-5xl font-extrabold tracking-tight mb-4 bg-linear-to-r from-foreground to-primary bg-clip-text text-transparent">
            Featured Projects
          </h2>

          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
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
              <div className="relative h-48 w-full overflow-hidden group">
                <Image
                  src={`/${project.image}`}
                  alt={project.title}
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-300"
                />

                <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </div>

              <CardHeader className="pb-2">
                <div className="flex items-center justify-between mb-2">
                  <CardTitle className="text-xl font-bold group-hover:text-primary transition-colors duration-300">
                    {project.title}
                  </CardTitle>

                  {project.featured && (
                    <span className="text-xs bg-linear-to-r from-primary to-purple-500 text-white px-2.5 py-1 rounded-full font-medium animate-pulse">
                      Featured
                    </span>
                  )}
                </div>

                <CardDescription className="text-base">
                  {project.description}
                </CardDescription>
              </CardHeader>

              <CardContent className="space-y-4">
                {/* Technologies */}
                <div className="flex flex-wrap gap-2">
                  {project.technologies.map((tech, techIndex) => (
                    <span 
                      key={techIndex}
                      className="text-xs bg-primary/10 text-primary px-2.5 py-1 rounded-md border border-primary/30 hover:border-primary transition duration-300 font-medium"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Action Buttons */}
                <div className="flex gap-3 pt-2">
                  {project.liveUrl && (
                    <Button asChild size="sm" className="gap-2 flex-1 bg-primary text-white hover:bg-primary/90 transition-all duration-300">
                      <a href={project.liveUrl} target="_blank" rel="noreferrer">
                        <ExternalLink className="w-4 h-4" />
                        Live Demo
                      </a>
                    </Button>
                  )}

                  {project.githubUrl && (
                    <Button asChild variant="outline" size="sm" className="gap-2 flex-1 border-primary/50 hover:border-primary hover:bg-primary/5 transition-all duration-300">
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

        {/* Call to Action
        <div className="text-center">
          <Button 
            variant="outline" 
            size="lg" 
            className="gap-2 border-primary/50 hover:border-primary hover:bg-primary/5 group transition-all duration-300"
          >
            View All Projects
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-300" />
          </Button>
        </div> */}
      </div>
    </section>
  );
}
