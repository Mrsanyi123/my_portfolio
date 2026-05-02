'use client';

import { Quote } from 'lucide-react';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';

type Testimonial = {
  quote: string;
  name: string;
  role: string;
  /** Two-letter initials for avatar fallback */
  initials: string;
};

const testimonials: Testimonial[] = [
  {
    quote:
      'I had the pleasure of working with Sanyi on a Website project for my company. He is a true professional and a pleasure to work with. He is always willing to help and goes above and beyond to ensure the project is successful. I would highly recommend him to anyone looking for a web developer.',
    name: 'Samuel',
    role: 'CEO of Pylon Trading PLC',
    initials: 'S',
  },
  {
    quote:
      'I collabrated with Sanyi on a project and we worked together in the same group.He will undoubtedly bring value to any project or organization he’s a part of.',
    name: 'Eyu Birhanu',
    role: 'Software Engineer',
    initials: 'EB',
  },
  {
    quote:
      'He raised the bar for our frontend quality—performance, accessibility, and polish all improved after he joined the effort.',
    name: 'Samira Okonkwo',
    role: 'Design director',
    initials: 'SO',
  },
];

export function Testimonials() {
  return (
    <section id="testimonials" className="py-20 md:py-32 px-6 md:px-8 border-t border-border">
      <div className="max-w-6xl mx-auto">
        <div className="mb-16 animate-fade-in-up">
          <h2 className="text-4xl md:text-5xl font-semibold mb-4">What people say</h2>
          <p className="text-lg text-muted-foreground max-w-2xl">
            Kind words from collaborators, clients, and teammates I have worked with.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-10">
          {testimonials.map((item, index) => (
            <figure
              key={item.name}
              className="group flex flex-col rounded-lg border border-border bg-card/30 p-6 md:p-8 animate-fade-in-up hover-lift"
              style={{ animationDelay: `${index * 0.08}s` }}
            >
              <Quote className="mb-4 size-8 text-muted-foreground/60" aria-hidden />
              <blockquote className="flex-1 text-sm leading-relaxed text-foreground/90 md:text-base">
                &ldquo;{item.quote}&rdquo;
              </blockquote>
              <figcaption className="mt-8 flex items-center gap-4 border-t border-border pt-6">
                <Avatar className="size-11 border border-border">
                  <AvatarFallback className="text-sm font-medium">{item.initials}</AvatarFallback>
                </Avatar>
                <div>
                  <div className="font-semibold">{item.name}</div>
                  <div className="text-sm text-muted-foreground">{item.role}</div>
                </div>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
