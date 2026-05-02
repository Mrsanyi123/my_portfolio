'use client';

import { Navigation } from '@/components/navigation';
import { Footer } from '@/components/footer';
import { Trophy, Medal, Star, Zap, BookOpen, Award } from 'lucide-react';

const achievements = [
  {
    title: '1st Place Winner',
    event: 'Addis Teen Code Hackathon by ALX',
    description: 'Achieved first place with my team in this prestigious hackathon competition.',
    icon: Trophy,
  },
  {
    title: '3rd Place Winner',
    event: 'Tech Titans Hack Fest',
    description: 'Secured third place in online hackathon with an innovative AI project.',
    icon: Medal,
  },
  {
    title: 'Best Beginner Project',
    event: 'FutureHacks 7',
    description: 'Won Best Beginner Project from Senior Category, showcasing exceptional potential.',
    icon: Star,
  },
  {
    title: 'Quarter Finals',
    event: 'A2SV AI For Impact Hackathon',
    description: 'Reached quarter finals with my team, ranking in top 200 from 600 teams.',
    icon: Zap,
  },
];

const certifications = [
  {
    title: 'Web Development',
    issuer: 'FreeCodeCamp',
    icon: BookOpen,
  },
  {
    title: 'Python Intermediate',
    issuer: 'SoloLearn',
    icon: Award,
  },
  {
    title: 'Data Structures & Algorithms',
    issuer: 'A2SV',
    icon: Award,
  },
  {
    title: 'Full-Stack Development',
    issuer: 'Personal Projects',
    icon: Zap,
  },
];

export default function AchievementsPage() {
  return (
    <main className="min-h-screen">
      <Navigation />
      
      <section className="pt-32 pb-20 px-6 md:px-8">
        <div className="max-w-6xl mx-auto">
          {/* Achievements Section */}
          <div className="mb-20">
            <div className="mb-12 animate-fade-in-up">
              <h1 className="text-4xl md:text-5xl font-semibold mb-4">Achievements</h1>
              <p className="text-lg text-muted-foreground max-w-2xl">
                Hackathon victories and milestones in my journey as a developer.
              </p>
            </div>

            <div className="space-y-4 md:space-y-6">
              {achievements.map((achievement, index) => {
                const Icon = achievement.icon;
                return (
                  <div
                    key={index}
                    className="group animate-fade-in-up border-b border-border pb-6 hover-lift"
                    style={{ animationDelay: `${index * 0.05}s` }}
                  >
                    <div className="flex gap-4">
                      <div className="flex-shrink-0">
                        <div className="w-12 h-12 rounded border border-border flex items-center justify-center group-hover:border-foreground transition-colors">
                          <Icon size={24} className="text-muted-foreground group-hover:text-foreground transition-colors" />
                        </div>
                      </div>
                      <div className="flex-1">
                        <h3 className="text-xl font-semibold mb-1">{achievement.title}</h3>
                        <p className="text-sm text-muted-foreground mb-2">{achievement.event}</p>
                        <p className="text-foreground/70">{achievement.description}</p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Certifications Section */}
          <div>
            <div className="mb-12 animate-fade-in-up">
              <h2 className="text-4xl md:text-5xl font-semibold mb-4">Certifications</h2>
              <p className="text-lg text-muted-foreground max-w-2xl">
                Professional certifications and learning achievements.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
              {certifications.map((cert, index) => {
                const Icon = cert.icon;
                return (
                  <div
                    key={index}
                    className="group animate-fade-in-up border border-border rounded p-6 hover-lift"
                    style={{ animationDelay: `${index * 0.05}s` }}
                  >
                    <div className="flex items-start gap-4">
                      <div className="w-10 h-10 rounded border border-border flex items-center justify-center flex-shrink-0 group-hover:border-foreground transition-colors">
                        <Icon size={20} className="text-muted-foreground group-hover:text-foreground transition-colors" />
                      </div>
                      <div>
                        <h3 className="font-semibold mb-1">{cert.title}</h3>
                        <p className="text-sm text-muted-foreground">{cert.issuer}</p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
