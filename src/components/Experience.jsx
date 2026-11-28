import { experience } from '../data/portfolio';
import { useReveal } from '../hooks/useReveal';

export default function Experience() {
  const revealRef = useReveal();

  return (
    <section id="experience" className="section" aria-labelledby="experience-heading">
      <div className="container">
        <div ref={revealRef} className="reveal">
          <p className="section-label">03 / Experience</p>
          <h2 id="experience-heading" className="section-heading">
            Where I&apos;ve learned by building.
          </h2>

          {experience.map((item) => (
            <article key={item.company} className="experience__item">
              <ExperienceMeta
                period={item.period}
                location={item.location}
              />
              <div>
                <h3 className="experience__role">{item.role}</h3>
                <p className="experience__company">{item.company}</p>
                <ul className="experience__list">
                  {item.highlights.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function ExperienceMeta({ period, location }) {
  return (
    <div className="experience__meta">
      <div>{period}</div>
      <div>{location}</div>
    </div>
  );
}