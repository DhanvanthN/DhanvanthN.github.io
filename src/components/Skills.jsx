import { skillGroups } from '../data/portfolio';
import { useReveal } from '../hooks/useReveal';

export default function Skills() {
  const revealRef = useReveal();

  return (
    <section id="skills" className="section" aria-labelledby="skills-heading">
      <div className="container">
        <div ref={revealRef} className="reveal">
          <p className="section-label">02 / Toolkit</p>
          <h2 id="skills-heading" className="section-heading">
            Tools I work with.
          </h2>

          <div className="skills__grid">
            {skillGroups.map((group) => (
              <div key={group.title} className="skills__group">
                <h3 className="skills__group-title">{group.title}</h3>
                {group.note ? (
                  <p className="skills__group-note">{group.note}</p>
                ) : null}
                <ul className="skills__list">
                  {group.items.map((item) => (
                    <li key={item} className="skills__item">
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}