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
                I&apos;m N. Dhanvanth, a Computer Science and Engineering student at
                Chennai Institute of Technology.
              </p>
              <p>
                I enjoy exploring how software works beneath the surface, experimenting
                with different technologies, and finding solutions to problems that
                aren&apos;t always straightforward.
              </p>
              <p>
                My interests span software development, artificial intelligence, backend
                systems, and building applications that are genuinely useful.
              </p>
              <p>
                I&apos;m continuously learning, building projects, and developing the
                engineering fundamentals needed to create better software.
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