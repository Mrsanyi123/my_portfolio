'use client';

import { useState } from 'react';
import { CheckCircle } from 'lucide-react';

export function Contact() {
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsLoading(true);

    setTimeout(() => {
      setIsLoading(false);
      setIsSubmitted(true);
      setTimeout(() => setIsSubmitted(false), 3000);
    }, 500);
  };

  return (
    <section id="contact" className="py-20 md:py-32 px-6 md:px-8">
      <div className="max-w-2xl mx-auto">
        <div className="mb-12 animate-fade-in-up">
          <h2 className="text-4xl md:text-5xl font-semibold mb-4">Get in touch</h2>
          <p className="text-lg text-muted-foreground">
            Have a project in mind? I&apos;m always interested in hearing about new opportunities.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6 animate-fade-in-up" style={{ animationDelay: '0.1s' }} id="contact-form">
          <div>
            <label htmlFor="name" className="block text-sm font-medium mb-2">
              Name
            </label>
            <input
              type="text"
              id="name"
              name="name"
              placeholder="Your name"
              required
              className="w-full px-4 py-2.5 rounded border border-border focus:border-foreground focus:ring-1 focus:ring-foreground outline-none transition-colors text-foreground placeholder:text-muted-foreground"
            />
          </div>

          <div>
            <label htmlFor="email" className="block text-sm font-medium mb-2">
              Email
            </label>
            <input
              type="email"
              id="email"
              name="email"
              placeholder="you@example.com"
              required
              className="w-full px-4 py-2.5 rounded border border-border focus:border-foreground focus:ring-1 focus:ring-foreground outline-none transition-colors text-foreground placeholder:text-muted-foreground"
            />
          </div>

          <div>
            <label htmlFor="message" className="block text-sm font-medium mb-2">
              Message
            </label>
            <textarea
              id="message"
              name="message"
              placeholder="Tell me about your project..."
              rows={5}
              required
              className="w-full px-4 py-2.5 rounded border border-border focus:border-foreground focus:ring-1 focus:ring-foreground outline-none transition-colors text-foreground placeholder:text-muted-foreground resize-none"
            />
          </div>

          <button
            type="submit"
            disabled={isLoading}
            className="w-full px-6 py-3 rounded bg-foreground text-background font-medium hover:bg-foreground/90 disabled:opacity-70 disabled:cursor-not-allowed transition-colors flex items-center justify-center gap-2"
          >
            {isLoading ? (
              <>
                <div className="w-4 h-4 border-2 border-background border-t-transparent rounded-full animate-spin" />
                Sending...
              </>
            ) : isSubmitted ? (
              <>
                <CheckCircle size={18} />
                Message sent!
              </>
            ) : (
              'Send message'
            )}
          </button>

          {isSubmitted && (
            <div className="p-4 rounded bg-secondary text-center text-sm animate-fade-in-up">
              Thanks for reaching out. I&apos;ll be in touch soon!
            </div>
          )}
        </form>
      </div>
    </section>
  );
}
