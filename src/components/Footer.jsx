import { ArrowUp, ArrowUpRight } from 'lucide-react';
import { LINKS, SOCIALS } from '../constants/links';
import { navItems } from '../data/portfolioData';

const YEAR = new Date().getFullYear();

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="footer-top">
          <div>
            <p className="footer-name">Satyam Pandey</p>
            <p className="footer-role">Java Backend Developer · Nashik, India</p>
          </div>

          <div>
            <p className="footer-label mono">Sections</p>
            <nav className="footer-links" aria-label="Footer">
              {navItems.slice(0, 4).map((item) => (
                <a key={item.href} href={item.href}>
                  {item.label}
                </a>
              ))}
            </nav>
          </div>

          <div>
            <p className="footer-label mono">More</p>
            <nav className="footer-links" aria-label="More sections">
              {navItems.slice(4).map((item) => (
                <a key={item.href} href={item.href}>
                  {item.label}
                </a>
              ))}
            </nav>
          </div>

          <div>
            <p className="footer-label mono">Elsewhere</p>
            <div className="footer-links">
              {SOCIALS.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target={social.href.startsWith('http') ? '_blank' : undefined}
                  rel={social.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                >
                  {social.label}
                  <ArrowUpRight size={11} aria-hidden="true" style={{ display: 'inline', marginLeft: 4 }} />
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <p>© {YEAR} Satyam Pandey. Built with React, Vite and Tailwind CSS.</p>
          <p className="mono">{LINKS.locationNote}</p>
          <a className="to-top" href="#home">
            Back to top
            <ArrowUp size={12} aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  );
}
