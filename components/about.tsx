'use client';

import { portfolioData } from '@/data/portfolio';
import { Card } from '@/components/ui/card';

export function About() {
  return (
    <section id="about" className="py-20 px-4 sm:px-6 lg:px-8 relative">
      <div className="max-w-4xl mx-auto">
        <div className="space-y-12">
          {/* Section Header */}
          <div className="text-center space-y-2">
            <h2 className="text-4xl sm:text-5xl font-bold neon-magenta drop-shadow-lg">
              About Me
            </h2>
            <p className="text-foreground/70 text-lg">
              Education, background, and expertise
            </p>
          </div>

          {/* Education Card */}
          <div className="glass group p-8 rounded-xl hover:glass-light transition-all duration-300 hover:glow-primary animate-in fade-in slide-in-from-bottom-4 duration-700" style={{ animationDelay: '100ms' }}>
            <div className="space-y-4">
              <div>
                <h3 className="text-2xl font-bold group-hover:neon-cyan transition-all duration-300 mb-2">
                  {portfolioData.education.degree}
                </h3>
                <p className="text-accent font-semibold text-lg group-hover:text-primary transition-colors duration-300">
                  {portfolioData.education.university}
                </p>
              </div>
              <p className="text-foreground/70 group-hover:text-foreground/80 leading-relaxed transition-colors duration-300">
                There is something powerful about transforming an idea into a working system. I enjoy building applications that reflect thoughtful design, while using Node.js and Express to create systems that are reliable and built to last.
                <br /><br />
                By combining modern frontend technologies with solid backend architecture, I develop applications that are not just functional, but carefully built with attention to detail and real-world use.
              </p>
            </div>
          </div>

          {/* Two Column Layout */}
          <div className="grid md:grid-cols-2 gap-6">
            {/* Languages */}
            <div className="glass group p-8 rounded-xl hover:glass-light transition-all duration-300 hover:glow-accent animate-in fade-in slide-in-from-bottom-4 duration-700" style={{ animationDelay: '200ms' }}>
              <h3 className="text-2xl font-bold text-accent group-hover:text-primary transition-colors duration-300 mb-6">Languages</h3>
              <div className="space-y-3">
                {portfolioData.languages.map((lang, idx) => (
                  <div key={idx} className="flex justify-between items-center">
                    <span className="font-medium text-foreground group-hover:text-foreground/90 transition-colors duration-300">{lang.language}</span>
                    <span className="text-sm text-accent glass px-3 py-1 rounded-full">
                      {lang.level}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Certifications */}
            <div className="glass group p-8 rounded-xl hover:glass-light transition-all duration-300 hover:glow-accent animate-in fade-in slide-in-from-bottom-4 duration-700" style={{ animationDelay: '300ms' }}>
              <h3 className="text-2xl font-bold text-accent group-hover:text-primary transition-colors duration-300 mb-6">Certifications</h3>
              <ul className="space-y-3">
                {portfolioData.certifications.map((cert, idx) => (
                  <li key={idx} className="flex items-start gap-3">
                    <span className="text-primary mt-1 flex-shrink-0">✓</span>
                    <span className="text-foreground/80 group-hover:text-foreground transition-colors duration-300">{cert}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Soft Skills */}
          <div className="glass p-8 rounded-xl animate-in fade-in slide-in-from-bottom-4 duration-700" style={{ animationDelay: '400ms' }}>
            <h3 className="text-2xl font-bold text-accent mb-6">Soft Skills</h3>
            <div className="flex flex-wrap gap-3">
              {portfolioData.softSkills.map((skill, idx) => (
                <span
                  key={idx}
                  className="px-4 py-2 glass hover:glass-light text-accent hover:text-primary rounded-full font-medium transition-all duration-200 hover:shadow-[0_0_10px_rgba(166,147,255,0.3)]"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
