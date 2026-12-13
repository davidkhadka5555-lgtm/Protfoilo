import { portfolio } from '@/lib/portfolio-content';

export function Footer() {
  return (
    <footer className="site-footer">
      <a href="/" className="footer-mark" aria-label="David Khadka, back to the home page">DK</a>
      <p>David Khadka, Full Stack Developer</p>
      <nav aria-label="Footer">
        <a href={`mailto:${portfolio.email}`}>Email</a>
        <a href={portfolio.links.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
        <a href={portfolio.links.github} target="_blank" rel="noreferrer">GitHub</a>
      </nav>
      <small>© {new Date().getFullYear()} David Khadka</small>
    </footer>
  );
}
