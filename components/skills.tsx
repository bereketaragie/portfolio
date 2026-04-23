'use client';

import { portfolioData } from '@/data/portfolio';

const skillCategories = [
  { name: 'Building Complete Systems', key: 'backend' as const, icon: '💡' },
  { name: 'Thoughtful Frontend Development', key: 'frontend' as const, icon: '🎨' },
  { name: 'Cross-Platform Applications', key: 'mobile' as const, icon: '📱' },
  { name: 'Data & Architecture', key: 'databases' as const, icon: '🗄️' },
  { name: 'Tools I Work With', key: 'tools' as const, icon: '🛠️' },
];

export function Skills() {
  return (
    <section id="skills" className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <div className="space-y-12">
          {/* Section Header */}
          <div className="text-center space-y-2">
            <h2 className="text-4xl sm:text-5xl font-bold neon-magenta drop-shadow-lg">
              Technical Skills
            </h2>
            <p className="text-foreground/70 text-lg">
              Tools, frameworks, and technologies I work with
            </p>
          </div>

          {/* Skills Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {skillCategories.map((category, idx) => (
              <div
                key={category.name}
                className="glass p-6 rounded-xl hover:glass-light transition-all duration-300 hover:shadow-lg hover:glow-primary group cursor-default animate-in fade-in slide-in-from-bottom-4 duration-700"
                style={{ animationDelay: `${idx * 100}ms` }}
              >
                <div className="space-y-4">
                  <div className="flex items-center gap-3">
                    <span className="text-3xl group-hover:scale-110 transition-transform duration-300">{category.icon}</span>
                    <h3 className="font-bold text-foreground group-hover:text-accent transition-colors duration-300">{category.name}</h3>
                  </div>
                  <ul className="space-y-2">
                    {portfolioData.skills[category.key].map((skill, sidx) => (
                      <li
                        key={skill}
                        className="text-sm text-foreground/70 hover:text-accent transition-all duration-200 hover:translate-x-1 transform"
                        style={{ animationDelay: `${sidx * 30}ms` }}
                      >
                        • {skill}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>

          {/* Skills Summary */}
          <div className="glass-light p-8 rounded-xl animate-in fade-in slide-in-from-bottom-4 duration-700 border-accent/20" style={{ animationDelay: '500ms' }}>
            <div className="space-y-4">
              <h3 className="text-2xl font-bold text-accent">Why These Skills?</h3>
              <p className="text-foreground/70 leading-relaxed">
                I focus on tools that allow me to build complete and reliable systems from start to finish. From designing user interfaces to structuring backend logic and managing data, I aim to create applications that are simple, functional, and built with long-term use in mind.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
