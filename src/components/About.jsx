import { aboutDetails } from '../data/portfolio';
import { useReveal } from '../hooks/useReveal';

export default function About() {
  const revealRef = useReveal();

  return (
    <section id="about" className="section" aria-labelledby="about-heading">
      <div className="container">
        <div ref={revealRef} className="reveal">
          <p className="section-label">01 / About</p>
          <h2 id="about-heading" className="section-heading">
            A little about how I think.
          </h2>

          <div className="about__grid">
            <div className="about__body">
              <p>
                I&apos;m a Computer Science and Engineering student at Chennai Institute
                of Technology, interested in software development, artificial intelligence
                and building systems that solve practical problems.
              </p>
              <p>
                I enjoy experimenting with technologies, understanding how systems work,
                and exploring better ways to approach engineering problems.
              </p>
            </div>

            <dl className="about__facts">
              {aboutDetails.map(({ label, value }) => (
                <div key={label} className="about__fact">
                  <dt>{label}</dt>
                  <dd>{value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}