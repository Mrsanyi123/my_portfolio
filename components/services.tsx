'use client';

import { Code2, Smartphone, Database, Palette, Zap, BarChart3 } from 'lucide-react';

const services = [
  {
    icon: Code2,
    title: 'Web Development',
    description: 'Full-stack applications built with React, Next.js, Node.js, and modern web technologies.',
  },
  {
    icon: Smartphone,
    title: 'Responsive Design',
    description: 'Mobile-first interfaces that adapt beautifully across all device sizes and screen resolutions.',
  },
  {
    icon: Database,
    title: 'Backend Systems',
    description: 'Scalable server-side solutions with databases, APIs, and real-time functionality.',
  },
  {
    icon: Palette,
    title: 'UI/UX Design',
    description: 'Clean, intuitive interfaces designed for accessibility and optimal user experience.',
  },
  {
    icon: Zap,
    title: 'Performance',
    description: 'Optimized applications focused on speed, SEO, and efficient resource utilization.',
  },
  {
    icon: BarChart3,
    title: 'AI Integration',
    description: 'Modern AI solutions integrated seamlessly into web applications and workflows.',
  },
];

export function Services() {
  return (
    <section id="services" className="py-20 md:py-32 px-6 md:px-8">
      <div className="max-w-6xl mx-auto">
        <div className="mb-16 animate-fade-in-up">
          <h2 className="text-4xl md:text-5xl font-semibold mb-4">Services</h2>
          <p className="text-lg text-muted-foreground max-w-2xl">
            I deliver comprehensive solutions across the full technology stack, from conception to deployment.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <div
                key={index}
                className="group animate-fade-in-up hover-lift"
                style={{ animationDelay: `${index * 0.05}s` }}
              >
                <div className="flex flex-col gap-3">
                  <div className="w-10 h-10 rounded border border-border flex items-center justify-center group-hover:border-foreground transition-colors">
                    <Icon size={20} className="text-muted-foreground group-hover:text-foreground transition-colors" />
                  </div>
                  <h3 className="text-lg font-semibold">{service.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {service.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
