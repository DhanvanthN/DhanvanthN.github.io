import { achievements } from '../data/portfolio';
import { useReveal } from '../hooks/useReveal';

export default function Achievements() {
  const revealRef = useReveal();

  return (
    <section
      id="achievements"
      className="section"
      aria-labelledby="achievements-heading"
    >
      <div className="container">
        <div ref={revealRef} className="reveal">
          <p className="section-label">05 / Recognition</p>
          <h2 id="achievements-heading" className="section-heading">
            Milestones along the way.
          </h2>

          {achievements.map((item) => (
            <figure key={item.event} className="recognition">
              <div className="recognition__badge">
                <strong>{item.title}</strong>
              </div>
              <figcaption>
                <p className="recognition__event">{item.event}</p>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}