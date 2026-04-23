'use client';

import { useState } from 'react';
import { portfolioData } from '@/data/portfolio';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Mail, Phone, MapPin, Send, ExternalLink } from 'lucide-react';

export function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const body = `Name: ${formData.name}\nEmail: ${formData.email}\n\n${formData.message}`;
    const gmailLink = `https://mail.google.com/mail/?view=cm&to=${encodeURIComponent(portfolioData.email)}&su=${encodeURIComponent(formData.subject || 'Contact Request')}&body=${encodeURIComponent(body)}`;

    window.open(gmailLink, '_blank');

    setFormData({ name: '', email: '', subject: '', message: '' });
    setIsSubmitted(true);
    setTimeout(() => setIsSubmitted(false), 3000);
  };

  return (
    <section id="contact" className="py-20 px-4 sm:px-6 lg:px-8 relative">
      <div className="max-w-4xl mx-auto">
        <div className="space-y-12">
          {/* Section Header */}
          <div className="text-center space-y-2">
            <h2 className="text-4xl sm:text-5xl font-bold neon-cyan drop-shadow-lg">
              Get In Touch
            </h2>
            <p className="text-foreground/70 text-lg">
              Let&apos;s connect and discuss opportunities
            </p>
          </div>

          {/* Contact Grid */}
          <div className="grid md:grid-cols-3 gap-6">
            {/* Email */}
            <div className="glass p-6 rounded-xl group hover:glass-light transition-all duration-300 text-center hover:glow-accent animate-in fade-in slide-in-from-bottom-4 duration-700">
              <div className="space-y-3">
                <div className="flex justify-center">
                  <div className="p-3 rounded-lg glass-light group-hover:text-primary transition-colors duration-300">
                    <Mail className="w-6 h-6 text-accent" />
                  </div>
                </div>
                <h3 className="font-semibold text-foreground group-hover:text-accent transition-colors duration-300">Email</h3>
                <a
                  href={`mailto:${portfolioData.email}`}
                  className="text-accent hover:text-primary transition-colors break-all font-medium"
                >
                  {portfolioData.email}
                </a>
              </div>
            </div>

            {/* Phone */}
            <div className="glass p-6 rounded-xl group hover:glass-light transition-all duration-300 text-center hover:glow-accent animate-in fade-in slide-in-from-bottom-4 duration-700" style={{ animationDelay: '100ms' }}>
              <div className="space-y-3">
                <div className="flex justify-center">
                  <div className="p-3 rounded-lg glass-light group-hover:text-primary transition-colors duration-300">
                    <Phone className="w-6 h-6 text-accent" />
                  </div>
                </div>
                <h3 className="font-semibold text-foreground group-hover:text-accent transition-colors duration-300">Phone</h3>
                <a
                  href={`tel:${portfolioData.phone}`}
                  className="text-accent hover:text-primary transition-colors font-medium"
                >
                  {portfolioData.phone}
                </a>
              </div>
            </div>

            {/* Location */}
            <div className="glass p-6 rounded-xl group hover:glass-light transition-all duration-300 text-center hover:glow-accent animate-in fade-in slide-in-from-bottom-4 duration-700" style={{ animationDelay: '200ms' }}>
              <div className="space-y-3">
                <div className="flex justify-center">
                  <div className="p-3 rounded-lg glass-light group-hover:text-primary transition-colors duration-300">
                    <MapPin className="w-6 h-6 text-accent" />
                  </div>
                </div>
                <h3 className="font-semibold text-foreground group-hover:text-accent transition-colors duration-300">Location</h3>
                <p className="text-foreground/70 group-hover:text-foreground/80 transition-colors duration-300">{portfolioData.location}</p>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="glass p-8 rounded-xl animate-in fade-in slide-in-from-bottom-4 duration-700" style={{ animationDelay: '300ms' }}>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                {/* Name Input */}
                <div className="space-y-2">
                  <label htmlFor="name" className="block text-sm font-medium text-foreground">
                    Full Name
                  </label>
                  <Input
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Your name"
                    required
                    className="bg-input border-accent/30 focus:border-accent focus:ring-accent/50"
                  />
                </div>

                {/* Email Input */}
                <div className="space-y-2">
                  <label htmlFor="email" className="block text-sm font-medium text-foreground">
                    Email Address
                  </label>
                  <Input
                    id="email"
                    name="email"
                    type="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="your.email@example.com"
                    required
                    className="bg-input border-accent/30 focus:border-accent focus:ring-accent/50"
                  />
                </div>
              </div>

              {/* Subject Input */}
              <div className="space-y-2">
                <label htmlFor="subject" className="block text-sm font-medium text-foreground">
                  Subject
                </label>
                <Input
                  id="subject"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  placeholder="What is this about?"
                  className="bg-input border-accent/30 focus:border-accent focus:ring-accent/50"
                />
              </div>

              {/* Message Textarea */}
              <div className="space-y-2">
                <label htmlFor="message" className="block text-sm font-medium text-foreground">
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Tell me about your project or opportunity..."
                  rows={6}
                  required
                  className="w-full px-3 py-2 rounded-lg border border-accent/30 bg-input text-foreground placeholder:text-foreground/40 focus:outline-none focus:border-accent focus:ring-2 focus:ring-accent/50 transition-colors resize-none"
                />
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                className="w-full rounded-lg text-base font-semibold h-12 glass-light hover:glow-primary text-accent hover:text-primary transition-all duration-300 flex items-center justify-center gap-2"
              >
                <Send className="w-5 h-5" />
                Send Message
              </button>

              {/* Success Message */}
              {isSubmitted && (
                <div className="p-4 rounded-lg glass-light border-accent/50 text-lime-400 text-center animate-in fade-in">
                  Thank you! Your message has been sent.
                </div>
              )}
            </form>
          </div>

          {/* Social Links */}
          <div className="glass-light p-8 rounded-xl animate-in fade-in slide-in-from-bottom-4 duration-700 border-accent/20" style={{ animationDelay: '400ms' }}>
            <div className="text-center space-y-6">
              <h3 className="text-2xl font-bold text-accent">Connect With Me</h3>
              <div className="flex justify-center gap-6 flex-wrap">
                <a
                  href={portfolioData.social.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-lg glass hover:glass-light text-accent hover:text-primary font-medium transition-all duration-300 hover:shadow-[0_0_15px_rgba(166,147,255,0.3)]"
                >
                  GitHub
                  <ExternalLink className="w-4 h-4" />
                </a>
                <a
                  href={portfolioData.social.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-lg glass hover:glass-light text-accent hover:text-primary font-medium transition-all duration-300 hover:shadow-[0_0_15px_rgba(166,147,255,0.3)]"
                >
                  LinkedIn
                  <ExternalLink className="w-4 h-4" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
