import { education } from '../data/portfolio';
import { useReveal } from '../hooks/useReveal';

export default function Education() {
  const revealRef = useReveal();

  return (
    <section id="education" className="section" aria-labelledby="education-heading">
      <div className="container">
        <div ref={revealRef} className="reveal">
          <p className="section-label">07 / Education</p>
          <h2 id="education-heading" className="sr-only">
            Education
          </h2>

          <div className="education__card">
            <div>
              <h3 className="education__school">{education.institution}</h3>
              <p className="education__location">{education.location}</p>
              <p className="education__degree">{education.degree}</p>
              <p className="education__field">{education.field}</p>
            </div>
            <div className="education__aside">
              <div>{education.period}</div>
              <div className="education__cgpa">CGPA: {education.cgpa}</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}