'use client';

type Project = {
  title: string;
  description: string;
  tags: string[];
};

type ProjectGroup = {
  label: string;
  description?: string;
  projects: Project[];
};

const projectGroups: ProjectGroup[] = [
  {
    label: 'Recent work',
    description: 'Product builds, experiments, and platforms I have shipped.',
    projects: [
      {
        title: 'AI Study Assistant',
        description:
          'Intelligent platform generating study notes, quizzes, and flashcards from user materials using AI.',
        tags: ['React', 'Python', 'FastAPI', 'Groq AI', 'Tailwind'],
      },
      {
        title: 'Go2Code Platform',
        description: 'Tech education platform connecting learners with expert developers and courses.',
        tags: ['Next.js', 'JavaScript', 'UI/UX', 'Figma', 'Performance'],
      },
      {
        title: 'YScroll — Mobile app',
        description:
          'Native-feel mobile experience for YScroll: smooth scrolling, saved sessions, and offline-friendly reading flows.',
        tags: ['React Native', 'TypeScript', 'Mobile', 'YScroll'],
      },
      {
        title: 'YScroll — Chrome extension',
        description:
          'Browser extension that brings YScroll features into any tab: quick capture, sync with the app, and lightweight UI.',
        tags: ['Chrome Extension', 'JavaScript', 'Web Extensions', 'YScroll'],
      },
    ],
  },
  {
    label: 'Client works',
    description: 'Marketing sites and custom business software delivered for clients.',
    projects: [
      {
        title: 'Business website — retail brand',
        description:
          'High-conversion marketing site for a retail business: product storytelling, store locator, and contact flows tuned for local SEO.',
        tags: ['Next.js', 'Tailwind', 'SEO', 'Content'],
      },
      {
        title: 'Business website — professional services',
        description:
          'Trust-focused brochure site for a services firm: case highlights, team profiles, and a streamlined inquiry funnel.',
        tags: ['Web', 'Design system', 'Forms', 'Analytics'],
      },
      {
        title: 'Business platform — dashboard & auth',
        description:
          'Dynamic web app for an operations-heavy business: role-based auth, admin dashboard, live data views, and self-serve account management.',
        tags: ['Next.js', 'Auth', 'Dashboard', 'PostgreSQL', 'API'],
      },
    ],
  },
];

export function Projects() {
  return (
    <section id="projects" className="py-20 md:py-32 px-6 md:px-8 border-t border-border">
      <div className="max-w-6xl mx-auto">
        <div className="mb-16 animate-fade-in-up">
          <h2 className="text-4xl md:text-5xl font-semibold mb-4">Recent Work</h2>
          <p className="text-lg text-muted-foreground max-w-2xl">
            A selection of work across product builds, YScroll, and client deliveries.
          </p>
        </div>

        <div className="space-y-20 md:space-y-24">
          {projectGroups.map((group, groupIndex) => (
            <div key={group.label}>
              <div className="mb-10 md:mb-12 animate-fade-in-up">
                <h3 className="text-2xl md:text-3xl font-semibold tracking-tight">{group.label}</h3>
                {group.description ? (
                  <p className="mt-2 max-w-2xl text-muted-foreground leading-relaxed">{group.description}</p>
                ) : null}
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-10">
                {group.projects.map((project, projectIndex) => {
                  const staggerIndex =
                    projectGroups
                      .slice(0, groupIndex)
                      .reduce((count, g) => count + g.projects.length, 0) + projectIndex;
                  return (
                    <div
                      key={project.title}
                      className="group animate-fade-in-up border-b border-border pb-8 hover-lift"
                      style={{ animationDelay: `${(staggerIndex % 8) * 0.06}s` }}
                    >
                      <h4 className="text-2xl font-semibold mb-3 group-hover:text-foreground/70 transition-colors">
                        {project.title}
                      </h4>
                      <p className="text-muted-foreground mb-4 leading-relaxed">{project.description}</p>
                      <div className="flex flex-wrap gap-2">
                        {project.tags.map((tag) => (
                          <span key={tag} className="text-xs px-2 py-1 rounded bg-secondary text-muted-foreground">
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
