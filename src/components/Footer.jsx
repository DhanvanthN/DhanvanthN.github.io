import { site } from '../data/portfolio';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container footer__inner">
        <span className="footer__brand">{site.brand}</span>
        <p>
          © {year} {site.name} · Built with care.
        </p>
      </div>
    </footer>
  );
}