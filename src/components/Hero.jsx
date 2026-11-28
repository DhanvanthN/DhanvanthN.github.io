import { Download, Github, Linkedin, Mail } from 'lucide-react';
import { site } from '../data/portfolio';
import { useReveal } from '../hooks/useReveal';

export default function Hero() {
  const revealRef = useReveal();

  return (
    <section id="hero" className="hero" aria-labelledby="hero-heading">
      <div className="hero__grid" aria-hidden="true" />
      <div className="hero__accent" aria-hidden="true" />

      <div className="container container--wide">
        <div ref={revealRef} className="hero__layout reveal">
          <div className="hero__primary">
            <p className="hero__eyebrow">
              Computer Science Student · Software Developer
            </p>
            <h1 id="hero-heading" className="hero__title">
              Building thoughtful software.
              <em>Exploring what&apos;s possible.</em>
            </h1>
          </div>

          <div className="hero__aside">
            <div className="hero__meta-col">
              <span className="hero__coord">13.08° N · 80.27° E</span>
              <span className="hero__name">N. Dhanvanth</span>
            </div>

            <p className="hero__lede">
              I&apos;m a Computer Science and Engineering student at Chennai Institute
              of Technology, interested in building useful software, exploring
              intelligent systems, and solving problems through technology.
            </p>

            <div className="hero__status">
              <span className="meta-pill">
                <span className="meta-pill__dot" aria-hidden="true" />
                Currently learning, building and exploring.
              </span>
            </div>

            <div className="hero__actions">
              <a href="#projects" className="btn btn--primary">
                View my projects
              </a>
              <a href="#contact" className="btn btn--secondary">
                Get in touch
              </a>
              <a
                href={site.resumePath}
                className="btn btn--ghost"
                download
                target="_blank"
                rel="noopener noreferrer"
              >
                <Download size={16} aria-hidden="true" />
                Download résumé
              </a>
            </div>

            <ul className="hero__social">
              <li>
                <a
                  href={site.social.github}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Github size={16} aria-hidden="true" />
                  GitHub
                </a>
              </li>
              <li>
                <a
                  href={site.social.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Linkedin size={16} aria-hidden="true" />
                  LinkedIn
                </a>
              </li>
              <li>
                <a href={`mailto:${site.email}`}>
                  <Mail size={16} aria-hidden="true" />
                  Email
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}