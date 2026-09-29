import { projects } from '../data/profile';
import { ProjectCard } from './ProjectCard';
import { SectionHeading } from './SectionHeading';

export function Projects() {
  return (
    <section id="work" className="py-24 md:py-32">
      <div className="container-page">
        <SectionHeading eyebrow="Selected work" title="Apps I've built and shipped.">
          Production apps you can download today — swipe through the screens or let them play.
        </SectionHeading>
        <div className="space-y-8 md:space-y-12">
          {projects.map((project, i) => (
            <ProjectCard key={project.slug} project={project} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
