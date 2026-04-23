'use client';

import { portfolioData } from '@/data/portfolio';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { ExternalLink } from 'lucide-react';

export function Projects() {
  return (
    <section id="projects" className="py-20 px-4 sm:px-6 lg:px-8 relative">
      <div className="max-w-5xl mx-auto">
        <div className="space-y-12">
          {/* Section Header */}
          <div className="text-center space-y-2">
            <h2 className="text-4xl sm:text-5xl font-bold neon-lime drop-shadow-lg">
              Featured Projects
            </h2>
            <p className="text-foreground/70 text-lg">
              Showcasing my recent work and expertise
            </p>
          </div>

          {/* Projects Grid */}
          <div className="space-y-6">
            {portfolioData.projects.map((project, idx) => (
              <div
                key={project.id}
                className="glass group overflow-hidden rounded-xl transition-all duration-300 hover:glass-light hover:glow-accent animate-in fade-in slide-in-from-bottom-4 duration-700"
                style={{ animationDelay: `${idx * 150}ms` }}
              >
                <div className="p-8 space-y-6">
                  {/* Project Header */}
                  <div className="space-y-3">
                    <div className="flex items-start justify-between gap-4">
                      <h3 className="text-2xl sm:text-3xl font-bold group-hover:neon-cyan transition-all duration-300">
                        {project.title}
                      </h3>
                      <ExternalLink className="w-5 h-5 text-accent/60 flex-shrink-0 mt-1 group-hover:text-primary transition-colors duration-300" />
                    </div>
                    <p className="text-foreground/70 text-lg leading-relaxed group-hover:text-foreground/80 transition-colors duration-300">
                      {project.description}
                    </p>
                  </div>

                  {/* Technologies */}
                  <div className="space-y-2">
                    <h4 className="font-semibold text-foreground text-sm uppercase tracking-wide text-accent group-hover:text-primary transition-colors duration-300">
                      Technologies
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {project.technologies.map((tech, tidx) => (
                        <span
                          key={tidx}
                          className="glass px-3 py-1 rounded-lg text-xs font-medium text-accent group-hover:text-primary transition-all duration-300 group-hover:shadow-[0_0_10px_rgba(166,147,255,0.3)]"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Highlights */}
                  <div className="space-y-2">
                    <h4 className="font-semibold text-foreground text-sm uppercase tracking-wide text-accent">
                      Key Highlights
                    </h4>
                    <ul className="grid sm:grid-cols-2 gap-2">
                      {project.highlights.map((highlight, hidx) => (
                        <li key={hidx} className="flex items-start gap-2 text-sm text-foreground/70 group-hover:text-foreground/80 transition-colors duration-300">
                          <span className="text-primary mt-1 flex-shrink-0">✓</span>
                          <span>{highlight}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Action Button */}
                  <div className="pt-4">
                    <button className="inline-flex items-center gap-2 px-4 py-2 rounded-lg glass hover:glass-light text-accent hover:text-primary font-medium transition-all duration-300 hover:shadow-[0_0_15px_rgba(166,147,255,0.3)]">
                      View Project
                      <ExternalLink className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Projects CTA */}
          <div className="glass-light p-8 rounded-xl text-center animate-in fade-in slide-in-from-bottom-4 duration-700" style={{ animationDelay: '300ms' }}>
            <div className="space-y-3">
              <h3 className="text-2xl font-bold text-accent">
                More Projects Coming Soon
              </h3>
              <p className="text-foreground/70">
                I&apos;m constantly building and improving projects. Check back soon for more updates!
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
