import { skillGroups, technicalInterests } from '../data/portfolio';
import { useReveal } from '../hooks/useReveal';

export default function Skills() {
  const revealRef = useReveal();

  return (
    <section id="skills" className="section" aria-labelledby="skills-heading">
      <div className="container">
        <div ref={revealRef} className="reveal">
          <p className="section-label">04 / Toolkit</p>
          <h2 id="skills-heading" className="section-heading">
            Technical interests &amp; tools.
          </h2>

          <p className="skills__interests">{technicalInterests.join(' · ')}</p>

          <h3 className="skills__subheading">Familiar tools</h3>

          <div className="skills__grid">
            {skillGroups.map((group) => (
              <div key={group.title} className="skills__group">
                <h4 className="skills__group-title">{group.title}</h4>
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