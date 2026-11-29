import { projects } from '../data/portfolio';
import { useReveal } from '../hooks/useReveal';

function ArchitectureDiagram({ steps }) {
  return (
    <div className="project__arch" role="region" aria-label="Architecture overview">
      <ol className="project__arch-list">
        {steps.map((step) => (
          <li key={step}>
            <span className="project__arch-step">{step}</span>
          </li>
        ))}
      </ol>
    </div>
  );
}

function ProjectEntry({ project }) {
  const techLine = project.technologies.join(' · ');

  return (
    <article
      className="project-entry"
      aria-labelledby={`project-${project.id}-title`}
    >
      <header className="project-entry__header">
        <div className="project-entry__title-row">
          <span className="project-entry__index">{project.index}</span>
          <h3 id={`project-${project.id}-title`} className="project-entry__title">
            {project.title}
          </h3>
        </div>
        <p className="project-entry__summary">{project.tagline}</p>
        <p className="project-entry__tech">
          <span className="project-entry__tech-label">Technologies:</span> {techLine}
        </p>
      </header>

      <dl className="project-entry__fields">
        <div className="project-entry__field">
          <dt>Focus</dt>
          <dd>{project.focus}</dd>
        </div>
        <div className="project-entry__field">
          <dt>Delivered</dt>
          <dd>{project.delivered}</dd>
        </div>
        <div className="project-entry__field">
          <dt>Repository</dt>
          <dd>
            <a
              href={project.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-link"
            >
              {project.repoUrl.replace('https://github.com/', 'github.com/')}
            </a>
          </dd>
        </div>
      </dl>

      <div className="project-entry__arch">
        <h4 className="project-entry__arch-heading">Architecture</h4>
        <ArchitectureDiagram steps={project.architecture} />
      </div>
    </article>
  );
}

export default function Projects() {
  const revealRef = useReveal();

  return (
    <section id="projects" className="section" aria-labelledby="projects-heading">
      <div className="container container--wide">
        <div ref={revealRef} className="reveal">
          <p className="section-label">03 / Selected Work</p>
          <h2 id="projects-heading" className="section-heading">
            Projects
          </h2>

          <div className="projects__stack">
            {projects.map((project) => (
              <ProjectEntry key={project.id} project={project} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}