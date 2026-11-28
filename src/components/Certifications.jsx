import { certifications } from '../data/portfolio';
import { useReveal } from '../hooks/useReveal';

export default function Certifications() {
  const revealRef = useReveal();

  return (
    <section
      id="certifications"
      className="section"
      aria-labelledby="certifications-heading"
    >
      <div className="container">
        <div ref={revealRef} className="reveal">
          <p className="section-label">06 / Learning</p>
          <h2 id="certifications-heading" className="section-heading">
            Learning never really stops.
          </h2>

          <ul className="certs__grid" role="list">
            {certifications.map((name, index) => (
              <li key={name} className="certs__item">
                <span className="certs__num" aria-hidden="true">
                  {String(index + 1).padStart(2, '0')}
                </span>
                {name}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}