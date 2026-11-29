import { useState } from 'react';
import { Check, Copy } from 'lucide-react';
import { site } from '../data/portfolio';
import { useReveal } from '../hooks/useReveal';

export default function Contact() {
  const revealRef = useReveal();
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(site.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      /* clipboard unavailable */
    }
  };

  const channels = [
    { label: 'Phone', value: site.phone, href: `tel:${site.phone.replace(/\s/g, '')}` },
    { label: 'GitHub', value: 'DhanvanthN', href: site.social.github },
    {
      label: 'LinkedIn',
      value: 'dhanvanth-n-085214310',
      href: site.social.linkedin,
    },
    {
      label: 'Portfolio',
      value: 'dhanvanthn.github.io',
      href: site.url,
    },
  ];

  return (
    <section id="contact" className="section contact" aria-labelledby="contact-heading">
      <div className="container">
        <div ref={revealRef} className="contact__grid reveal">
          <div>
            <h2 id="contact-heading" className="contact__heading">
              Have something interesting in mind?
            </h2>
            <p className="contact__lede">
              I&apos;m always interested in connecting with people, exploring ideas,
              and building meaningful things with technology.
            </p>

            <div className="contact__email-block">
              <a className="contact__email-link" href={`mailto:${site.email}`}>
                {site.email}
              </a>
              <button
                type="button"
                className={`copy-btn ${copied ? 'is-copied' : ''}`}
                onClick={copyEmail}
                aria-live="polite"
              >
                {copied ? (
                  <>
                    <Check size={14} aria-hidden="true" />
                    Copied
                  </>
                ) : (
                  <>
                    <Copy size={14} aria-hidden="true" />
                    Copy email
                  </>
                )}
              </button>
            </div>
          </div>

          <ul className="contact__channels">
            {channels.map(({ label, value, href }) => (
              <li key={label} className="contact__channel">
                <span className="contact__channel-label">{label}</span>
                <a
                  href={href}
                  target={label === 'Phone' ? undefined : '_blank'}
                  rel={label === 'Phone' ? undefined : 'noopener noreferrer'}
                >
                  {value}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}