'use client';

import { portfolioData } from '@/data/portfolio';
import { ArrowDown, Download } from 'lucide-react';
import { Button } from '@/components/ui/button';

export function Hero() {
  const downloadCV = () => {
    const link = document.createElement('a');
    link.href = '/Bereket_Aragie_CV.pdf';
    link.download = 'Bereket_Aragie_CV.pdf';
    link.click();
  };

  const scrollToContact = () => {
    const element = document.querySelector('#contact');
    element?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="min-h-screen flex items-center justify-center pt-20 pb-12 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
      {/* Background gradient orbs */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-primary/20 rounded-full mix-blend-screen filter blur-3xl animate-pulse" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-accent/20 rounded-full mix-blend-screen filter blur-3xl animate-pulse" />
      
      <div className="max-w-3xl w-full mx-auto relative z-10">
        <div className="space-y-8 text-center">
          {/* Name with glow */}
          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-foreground tracking-tight neon-cyan drop-shadow-lg">
            {portfolioData.name}
          </h1>

          {/* Role & Bio */}
          <div className="space-y-4">
            <p className="text-xl sm:text-2xl text-accent font-semibold neon-cyan">
              {portfolioData.subtitle}
            </p>
            <p className="text-base sm:text-lg text-foreground/70 max-w-2xl mx-auto leading-relaxed">
              {portfolioData.bio}
            </p>
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center pt-8">
            <button
              onClick={scrollToContact}
              className="glass-light text-base font-semibold h-12 px-8 rounded-xl text-accent hover:text-primary transition-all duration-300 hover:shadow-[0_0_20px_rgba(236,72,153,0.4)] hover:scale-105"
            >
              Get in Touch
            </button>
            <button
              onClick={downloadCV}
              className="glass-light text-base font-semibold h-12 px-8 rounded-xl text-primary transition-all duration-300 hover:shadow-[0_0_20px_rgba(166,147,255,0.4)] hover:scale-105 flex items-center justify-center gap-2 mx-auto sm:mx-0"
            >
              <Download className="w-4 h-4" />
              Download CV
            </button>
          </div>

          {/* Scroll Indicator */}
          <div className="pt-12 animate-bounce">
            <ArrowDown className="w-5 h-5 mx-auto text-accent" />
          </div>
        </div>
      </div>
    </section>
  );
}
