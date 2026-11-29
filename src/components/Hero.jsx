import { ArrowUpRight, Download, Github, Linkedin, Mail } from 'lucide-react';
import { aboutDetails, site } from '../data/portfolio';
import { useReveal } from '../hooks/useReveal';

export default function Hero() {
  const revealRef = useReveal();

  return (
    <section id="hero" className="hero" aria-labelledby="hero-name">
      <div className="container container--wide">
        <div ref={revealRef} className="hero__layout reveal">
          <div className="hero__main">
            <p className="hero__role">Computer Science and Engineering student</p>
            <p className="hero__preface">
              <span>Chennai, India</span>
              <span className="hero__preface-sep" aria-hidden="true">
                ·
              </span>
              <span>2024 – 2028</span>
            </p>

            <h1 id="hero-name" className="hero__identity type-lucida-calligraphy">
              <span className="hero__identity-line">N Dhanvanth</span>
            </h1>

            <p className="hero__descriptor">
              Software Development · Artificial Intelligence
            </p>

            <p className="hero__lede">
              I&apos;m a Computer Science and Engineering student at Chennai Institute
              of Technology, interested in software development, artificial intelligence
              and building systems that solve practical problems.
            </p>

            <p className="hero__lede">
              I enjoy experimenting with technologies, understanding how systems work,
              and exploring better ways to approach engineering problems.
            </p>

            <div className="hero__actions">
              <a href="#projects" className="btn btn--primary btn--compact">
                View projects
              </a>
              <a href="#contact" className="btn btn--secondary btn--compact">
                Contact
              </a>
            </div>

            <HeroLinks site={site} />
          </div>

          <aside className="hero__aside" aria-label="Overview">
            <p className="hero__aside-label">Overview</p>
            <dl className="hero__aside-list">
              {aboutDetails.map(({ label, value }) => (
                <div key={label} className="hero__aside-row">
                  <dt>{label}</dt>
                  <dd>{value}</dd>
                </div>
              ))}
            </dl>
          </aside>
        </div>
      </div>
    </section>
  );
}

function HeroLinks({ site: siteData }) {
  return (
    <div className="hero__utility">
      <a
        href={siteData.resumePath}
        className="hero__utility-link"
        download
        target="_blank"
        rel="noopener noreferrer"
      >
        <Download size={15} aria-hidden="true" />
        Download résumé
      </a>
      <span className="hero__utility-sep" aria-hidden="true" />
      <ul className="hero__social">
        <li>
          <a href={siteData.url} rel="noopener noreferrer">
            Portfolio
          </a>
        </li>
        <li>
          <a
            href={siteData.social.github}
            target="_blank"
            rel="noopener noreferrer"
          >
            <Github size={15} aria-hidden="true" />
            GitHub
            <ArrowUpRight size={12} aria-hidden="true" className="hero__ext" />
          </a>
        </li>
        <li>
          <a
            href={siteData.social.linkedin}
            target="_blank"
            rel="noopener noreferrer"
          >
            <Linkedin size={15} aria-hidden="true" />
            LinkedIn
            <ArrowUpRight size={12} aria-hidden="true" className="hero__ext" />
          </a>
        </li>
        <li>
          <a href={`mailto:${siteData.email}`}>
            <Mail size={15} aria-hidden="true" />
            Email
          </a>
        </li>
      </ul>
    </div>
  );
}