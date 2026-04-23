'use client';

import { portfolioData } from '@/data/portfolio';
import { Card } from '@/components/ui/card';
import { Briefcase } from 'lucide-react';

export function Experience() {
  return (
    <section id="experience" className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <div className="space-y-12">
          {/* Section Header */}
          <div className="text-center space-y-2">
            <h2 className="text-4xl sm:text-5xl font-bold neon-magenta drop-shadow-lg">
              Professional Experience
            </h2>
            <p className="text-foreground/70 text-lg">
              My journey in the tech industry
            </p>
          </div>

          {/* Experience Timeline */}
          <div className="space-y-6">
            {portfolioData.experience.map((exp, idx) => (
              <div
                key={exp.id}
                className="glass p-8 rounded-xl group hover:glass-light transition-all duration-300 hover:glow-primary animate-in fade-in slide-in-from-bottom-4 duration-700"
                style={{ animationDelay: `${idx * 150}ms` }}
              >
                <div className="space-y-4">
                  {/* Header with Icon */}
                  <div className="flex items-start gap-4">
                    <div className="p-3 rounded-lg glass-light flex-shrink-0 group-hover:text-primary transition-colors duration-300">
                      <Briefcase className="w-6 h-6" />
                    </div>
                    <div className="flex-grow">
                      <h3 className="text-2xl font-bold group-hover:neon-cyan transition-all duration-300">
                        {exp.position}
                      </h3>
                      <p className="text-lg text-accent font-semibold group-hover:text-primary transition-colors duration-300">
                        {exp.company}
                      </p>
                    </div>
                  </div>

                  {/* Description */}
                  <p className="text-foreground/70 leading-relaxed pl-16 group-hover:text-foreground/80 transition-colors duration-300">
                    {exp.description}
                  </p>

                  {/* What I Learned */}
                  <div className="pl-16 space-y-2">
                    <h4 className="font-semibold text-accent text-sm group-hover:text-primary transition-colors duration-300">Key Learnings:</h4>
                    <ul className="space-y-1 text-sm text-foreground/70 group-hover:text-foreground/80 transition-colors duration-300">
                      <li>• Network infrastructure and system administration fundamentals</li>
                      <li>• Troubleshooting and problem-solving in production environments</li>
                      <li>• Security best practices and system monitoring</li>
                      <li>• Professional collaboration and workplace communication</li>
                    </ul>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Currently Seeking */}
          <div className="glass-light p-8 rounded-xl animate-in fade-in slide-in-from-bottom-4 duration-700 border-accent/20" style={{ animationDelay: '300ms' }}>
            <div className="space-y-3">
              <h3 className="text-2xl font-bold text-accent">Currently Seeking</h3>
              <p className="text-foreground/70 leading-relaxed">
                I&apos;m open to opportunities in mobile development, web development, and backend engineering. 
                Whether it&apos;s building new features, improving existing systems, or tackling challenging problems, 
                I&apos;m excited to contribute to innovative projects and grow my skills further.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
