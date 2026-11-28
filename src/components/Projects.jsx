import { projects } from '../data/portfolio';
import { useReveal } from '../hooks/useReveal';

function ArchitectureFlow({ steps, horizontal = false }) {
  if (horizontal) {
    return (
      <ol className="arch-flow arch-flow--horizontal" aria-label="System architecture flow">
        {steps.map((step, i) => (
          <li key={step} className="arch-flow__step-wrap" style={{ display: 'contents' }}>
            <span className="arch-flow__step">{step}</span>
            {i < steps.length - 1 ? (
              <span className="arch-flow__arrow" aria-hidden="true">
                →
              </span>
            ) : null}
          </li>
        ))}
      </ol>
    );
  }

  return (
    <ol className="arch-flow" aria-label="System architecture flow">
      {steps.map((step) => (
        <li key={step} className="arch-flow__step">
          {step}
        </li>
      ))}
    </ol>
  );
}

const STACK_LABELS = {
  frontend: 'Frontend',
  backend: 'Backend',
  communication: 'Communication',
  ai: 'AI',
};

const stackLabel = (key) =>
  STACK_LABELS[key] ??
  key.charAt(0).toUpperCase() + key.slice(1);

function StackRows({ stack }) {
  return (
    <div className="project__stacks">
      {Object.entries(stack).map(([key, values]) => (
        <div key={key} className="project__stack-row">
          <span className="project__stack-label">{stackLabel(key)}</span>
          <span className="project__stack-tags">
            {values.join(' · ')}
          </span>
        </div>
      ))}
    </div>
  );
}

function ProjectCard({ project }) {
  const isFlow = project.layout === 'flow';
  const allStack = { ...project.stack };

  return (
    <article
      className={`project project--${project.layout}`}
      aria-labelledby={`project-${project.id}-title`}
    >
      <div className="project__content">
        <p className="project__index">Project {project.index}</p>
        <h3 id={`project-${project.id}-title`} className="project__title">
          {project.title}
        </h3>
        <p className="project__full-title">{project.fullTitle}</p>
        <p className="project__tagline">{project.tagline}</p>

        <div className="project__block">
          <h4>Problem</h4>
          <p>{project.problem}</p>
        </div>
        <div className="project__block">
          <h4>What was built</h4>
          <p>{project.built}</p>
        </div>

        <StackRows stack={allStack} />

        <p className="project__placeholder" role="note">
          Repository and live demo links — placeholder (to be added).
        </p>
      </div>

      <div className="project__viz">
        <p className="project__viz-title">Architecture</p>
        <ArchitectureFlow steps={project.architecture} horizontal={isFlow} />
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
          <p className="section-label">04 / Selected Work</p>
          <h2 id="projects-heading" className="section-heading">
            Things I&apos;ve been building.
          </h2>

          <div className="projects__stack">
            {projects.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}