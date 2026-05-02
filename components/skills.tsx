'use client';

import { Database, Layers, Server, Wrench } from 'lucide-react';
import { cn } from '@/lib/utils';

type Skill = {
  name: string;
  slug: string;
  /** Brand hex without # for Simple Icons CDN */
  color: string;
  /** Invert in dark mode so black marks stay visible on dark backgrounds */
  invertInDark?: boolean;
};

type SkillCategory = {
  title: string;
  description: string;
  icon: typeof Layers;
  skills: Skill[];
};

const categories: SkillCategory[] = [
  {
    title: 'Frontend',
    description: 'Interfaces, design systems, and client-side performance.',
    icon: Layers,
    skills: [
      { name: 'React', slug: 'react', color: '61DAFB' },
      { name: 'Next.js', slug: 'nextdotjs', color: '000000', invertInDark: true },
      { name: 'TypeScript', slug: 'typescript', color: '3178C6' },
      { name: 'JavaScript', slug: 'javascript', color: 'F7DF1E' },
      { name: 'Tailwind CSS', slug: 'tailwindcss', color: '06B6D4' },
      { name: 'HTML5', slug: 'html5', color: 'E34F26' },
      { name: 'CSS3', slug: 'css3', color: '1572B6' },
    ],
  },
  {
    title: 'Backend',
    description: 'APIs, services, and scalable application logic.',
    icon: Server,
    skills: [
      { name: 'Node.js', slug: 'nodedotjs', color: '339933' },
      { name: 'Python', slug: 'python', color: '3776AB' },
      { name: 'FastAPI', slug: 'fastapi', color: '009688' },
      { name: 'Express', slug: 'express', color: '000000', invertInDark: true },
      { name: 'REST & HTTP', slug: 'axios', color: '5A29E4' },
    ],
  },
  {
    title: 'Database & data',
    description: 'Persistence, modeling, and data access layers.',
    icon: Database,
    skills: [
      { name: 'PostgreSQL', slug: 'postgresql', color: '4169E1' },
      { name: 'MongoDB', slug: 'mongodb', color: '47A248' },
      { name: 'Redis', slug: 'redis', color: 'DC382D' },
      { name: 'Prisma', slug: 'prisma', color: '2D3748' },
    ],
  },
  {
    title: 'Tools & platforms',
    description: 'Shipping, collaboration, and day-to-day workflow.',
    icon: Wrench,
    skills: [
      { name: 'Git', slug: 'git', color: 'F05032' },
      { name: 'Docker', slug: 'docker', color: '2496ED' },
      { name: 'GitHub Actions', slug: 'githubactions', color: '2088FF' },
      { name: 'Vercel', slug: 'vercel', color: '000000', invertInDark: true },
      { name: 'Figma', slug: 'figma', color: 'F24E1E' },
      { name: 'VS Code', slug: 'visualstudiocode', color: '007ACC' },
    ],
  },
];

function SkillChip({ skill }: { skill: Skill }) {
  const src = `https://cdn.simpleicons.org/${skill.slug}/${skill.color}`;

  return (
    <div className="inline-flex items-center gap-2 rounded-md border border-border bg-card px-3 py-2 text-sm transition-colors hover:border-foreground/40">
      <img
        src={src}
        alt=""
        width={20}
        height={20}
        className={cn('size-5 shrink-0', skill.invertInDark && 'dark:invert')}
      />
      <span className="font-medium text-foreground">{skill.name}</span>
    </div>
  );
}

export function Skills() {
  return (
    <section id="skills" className="py-20 md:py-32 px-6 md:px-8 border-t border-border">
      <div className="max-w-6xl mx-auto">
        <div className="mb-16 animate-fade-in-up">
          <h2 className="text-4xl md:text-5xl font-semibold mb-4">Skills</h2>
          <p className="text-lg text-muted-foreground max-w-2xl">
            Technologies and tools I use to design, build, and ship production software end to end.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-10">
          {categories.map((category, index) => {
            const CategoryIcon = category.icon;
            return (
              <div
                key={category.title}
                className="rounded-lg border border-border bg-background p-6 md:p-8 animate-fade-in-up hover-lift"
                style={{ animationDelay: `${index * 0.06}s` }}
              >
                <div className="mb-6 flex items-start gap-4">
                  <div className="flex size-11 shrink-0 items-center justify-center rounded border border-border">
                    <CategoryIcon className="size-5 text-muted-foreground" aria-hidden />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold">{category.title}</h3>
                    <p className="mt-1 text-sm text-muted-foreground leading-relaxed">{category.description}</p>
                  </div>
                </div>
                <div className="flex flex-wrap gap-2">
                  {category.skills.map((skill) => (
                    <SkillChip key={skill.slug} skill={skill} />
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
