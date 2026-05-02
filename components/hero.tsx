'use client';

import { Github, Linkedin, Twitter, Youtube } from 'lucide-react';

export function Hero() {
  return (
    <section className="pt-32 pb-20 px-6 md:px-8">
      <div className="max-w-4xl mx-auto space-y-16">
        {/* Header */}
        <div className="space-y-6 animate-fade-in-up">
          <h1 className="text-5xl md:text-7xl font-semibold leading-tight text-balance">
            Founder. Developer. Creator.
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl leading-relaxed">
            I'm Sanyi Diriba, a Full-stack developer and founder with 7M+ views. I create high-performance websites and applications for businesses, and share insights about building in tech.
          </p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-8 animate-fade-in-up" style={{ animationDelay: '0.1s' }}>
        <div>
            <div className="text-3xl md:text-4xl font-semibold">10+</div>
            <p className="text-sm text-muted-foreground mt-2">Projects</p>
          </div>
          <div>
            <div className="text-3xl md:text-4xl font-semibold">7M+</div>
            <p className="text-sm text-muted-foreground mt-2">Total Views</p>
          </div>
          <div>
            <div className="text-3xl md:text-4xl font-semibold">40K+</div>
            <p className="text-sm text-muted-foreground mt-2">Followers</p>
          </div>
  
        </div>

        {/* CTA Section */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6 pt-4 animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
          <a
            href="#contact"
            className="px-6 py-3 rounded bg-foreground text-background font-medium hover-lift"
          >
            Get in touch
          </a>
          <div className="flex gap-4">
            <a
              href="https://github.com/Mrsanyi123"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 text-muted-foreground hover:text-foreground transition-colors"
              aria-label="GitHub"
            >
              <Github size={20} />
            </a>
            <a
              href="https://linkedin.com/in/sanyi-diriba"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 text-muted-foreground hover:text-foreground transition-colors"
              aria-label="LinkedIn"
            >
              <Linkedin size={20} />
            </a>
            <a
              href="https://x.com/imsanyidiriba"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 text-muted-foreground hover:text-foreground transition-colors"
              aria-label="Twitter"
            >
              <Twitter size={20} />
            </a>
            <a
              href="https://youtube.com/Sanyi-Diriba"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 text-muted-foreground hover:text-foreground transition-colors"
              aria-label="YouTube"
            >
              <Youtube size={20} />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
