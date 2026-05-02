'use client';

import { Github, Linkedin, Twitter, Youtube } from 'lucide-react';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-border py-12 px-6 md:px-8">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12 mb-8 pb-8 border-b border-border">
          <div>
            <h3 className="font-semibold mb-4">Navigation</h3>
            <ul className="space-y-2 text-sm">
              <li><a href="/" className="text-muted-foreground hover:text-foreground transition-colors">Home</a></li>
              <li><a href="/#services" className="text-muted-foreground hover:text-foreground transition-colors">Services</a></li>
              <li><a href="/#skills" className="text-muted-foreground hover:text-foreground transition-colors">Skills</a></li>
              <li><a href="/#projects" className="text-muted-foreground hover:text-foreground transition-colors">Work</a></li>
              <li><a href="/#testimonials" className="text-muted-foreground hover:text-foreground transition-colors">Testimonials</a></li>
              <li><a href="/achievements" className="text-muted-foreground hover:text-foreground transition-colors">Achievements</a></li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold mb-4">Services</h3>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="text-muted-foreground hover:text-foreground transition-colors">Web Development</a></li>
              <li><a href="#" className="text-muted-foreground hover:text-foreground transition-colors">UI/UX Design</a></li>
              <li><a href="#" className="text-muted-foreground hover:text-foreground transition-colors">Backend Systems</a></li>
              <li><a href="#" className="text-muted-foreground hover:text-foreground transition-colors">Performance</a></li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold mb-4">Connect</h3>
            <div className="flex gap-3">
              <a href="https://github.com/Mrsanyi123" target="_blank" rel="noopener noreferrer" className="p-2 text-muted-foreground hover:text-foreground transition-colors" aria-label="GitHub">
                <Github size={20} />
              </a>
              <a href="https://linkedin.com/sanyi-diriba" target="_blank" rel="noopener noreferrer" className="p-2 text-muted-foreground hover:text-foreground transition-colors" aria-label="LinkedIn">
                <Linkedin size={20} />
              </a>
              <a href="https://x.com/imsanyidiriba" target="_blank" rel="noopener noreferrer" className="p-2 text-muted-foreground hover:text-foreground transition-colors" aria-label="Twitter">
                <Twitter size={20} />
              </a>
              <a href="https://youtube.com/Sanyi-Diriba" target="_blank" rel="noopener noreferrer" className="p-2 text-muted-foreground hover:text-foreground transition-colors" aria-label="YouTube">
                <Youtube size={20} />
              </a>
            </div>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 text-sm text-muted-foreground">
          <p>© {currentYear} Sanyi Diriba. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-foreground transition-colors">Privacy</a>
            <a href="#" className="hover:text-foreground transition-colors">Terms</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
