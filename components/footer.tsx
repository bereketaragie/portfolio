'use client';

import { portfolioData } from '@/data/portfolio';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-accent/20 glass transition-colors duration-300">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          {/* Brand */}
          <div className="space-y-3">
            <h3 className="text-lg font-bold neon-cyan">Bereket</h3>
            <p className="text-sm text-foreground/70">
              Full-stack developer crafting beautiful, functional applications.
            </p>
          </div>

          {/* Quick Links */}
          <div className="space-y-3">
            <h4 className="font-semibold text-accent">Quick Links</h4>
            <ul className="space-y-2 text-sm">
              {[
                { label: 'About', href: '#about' },
                { label: 'Skills', href: '#skills' },
                { label: 'Projects', href: '#projects' },
                { label: 'Contact', href: '#contact' },
              ].map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-foreground/70 hover:text-accent transition-colors duration-200"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div className="space-y-3">
            <h4 className="font-semibold text-accent">Contact</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <a
                  href={`mailto:${portfolioData.email}`}
                  className="text-foreground/70 hover:text-accent transition-colors duration-200"
                >
                  {portfolioData.email}
                </a>
              </li>
              <li>
                <a
                  href={`tel:${portfolioData.phone}`}
                  className="text-foreground/70 hover:text-accent transition-colors duration-200"
                >
                  {portfolioData.phone}
                </a>
              </li>
              <li className="text-foreground/70">{portfolioData.location}</li>
            </ul>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-accent/20 pt-8">
          {/* Copyright */}
          <div className="text-center text-sm text-foreground/70">
            <p>
              © {currentYear} {portfolioData.name}. All rights reserved.
            </p>
            <p className="mt-2">
              Designed & developed with passion using React & Tailwind CSS.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
