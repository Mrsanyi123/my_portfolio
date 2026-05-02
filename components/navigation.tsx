'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Menu, X } from 'lucide-react';

export function Navigation() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-background border-b border-border">
      <div className="max-w-6xl mx-auto px-6 md:px-8">
        <div className="flex justify-between items-center h-16">
          <Link href="/" className="text-sm font-semibold tracking-wide">
            SANYI
          </Link>

          <div className="hidden md:flex items-center gap-12">
            <Link
              href="/"
              className="text-sm text-muted-foreground hover:text-foreground transition-colors duration-200"
            >
              Work
            </Link>
            <Link
              href="/#services"
              className="text-sm text-muted-foreground hover:text-foreground transition-colors duration-200"
            >
              Services
            </Link>
            <Link
              href="/#skills"
              className="text-sm text-muted-foreground hover:text-foreground transition-colors duration-200"
            >
              Skills
            </Link>
            <Link
              href="/#testimonials"
              className="text-sm text-muted-foreground hover:text-foreground transition-colors duration-200"
            >
              Testimonials
            </Link>
            <Link
              href="/achievements"
              className="text-sm text-muted-foreground hover:text-foreground transition-colors duration-200"
            >
              Achievements
            </Link>
            <a
              href="/#contact"
              className="text-sm font-medium px-5 py-2 rounded border border-foreground text-foreground hover:bg-foreground hover:text-background transition-colors duration-200"
            >
              Contact
            </a>
          </div>

          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden p-2"
            aria-label="Toggle menu"
          >
            {isOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>

        {isOpen && (
          <div className="md:hidden border-t border-border animate-fade-in-up">
            <div className="px-0 py-4 space-y-3">
              <Link
                href="/"
                className="block text-sm text-muted-foreground hover:text-foreground transition-colors py-2"
                onClick={() => setIsOpen(false)}
              >
                Work
              </Link>
              <Link
                href="/#services"
                className="block text-sm text-muted-foreground hover:text-foreground transition-colors py-2"
                onClick={() => setIsOpen(false)}
              >
                Services
              </Link>
              <Link
                href="/#skills"
                className="block text-sm text-muted-foreground hover:text-foreground transition-colors py-2"
                onClick={() => setIsOpen(false)}
              >
                Skills
              </Link>
              <Link
                href="/#testimonials"
                className="block text-sm text-muted-foreground hover:text-foreground transition-colors py-2"
                onClick={() => setIsOpen(false)}
              >
                Testimonials
              </Link>
              <Link
                href="/achievements"
                className="block text-sm text-muted-foreground hover:text-foreground transition-colors py-2"
                onClick={() => setIsOpen(false)}
              >
                Achievements
              </Link>
              <a
                href="/#contact"
                className="block text-sm font-medium px-5 py-2 rounded border border-foreground text-foreground hover:bg-foreground hover:text-background transition-colors duration-200 text-center"
                onClick={() => setIsOpen(false)}
              >
                Contact
              </a>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
