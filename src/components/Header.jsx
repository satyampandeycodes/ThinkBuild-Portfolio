import { useEffect, useRef, useState } from 'react';
import { Menu, X, Download, ArrowUpRight } from 'lucide-react';
import { LINKS, SOCIALS } from '../constants/links';
import { navItems } from '../data/portfolioData';

export default function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState('home');
  const menuRef = useRef(null);
  const toggleRef = useRef(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const sections = navItems
      .map((item) => document.querySelector(item.href))
      .filter(Boolean);

    if (!sections.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActive(entry.target.id);
          }
        });
      },
      { rootMargin: '-38% 0px -52% 0px', threshold: 0 }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!open) return;

    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const dialog = menuRef.current;
    const focusables = dialog
      ? [...dialog.querySelectorAll('a[href], button:not([disabled])')]
      : [];
    focusables[0]?.focus();

    const onKey = (event) => {
      if (event.key === 'Escape') {
        setOpen(false);
        toggleRef.current?.focus();
        return;
      }

      if (event.key !== 'Tab' || focusables.length === 0) return;

      const first = focusables[0];
      const last = focusables[focusables.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener('keydown', onKey);
    };
  }, [open]);

  return (
    <>
      <header className="site-header" data-scrolled={scrolled}>
        <a href="#home" className="site-mark" aria-label="Satyam Pandey — back to top">
          <span className="site-mark-name">Satyam Pandey</span>
          <span className="site-mark-sub mono">Java / Backend</span>
        </a>

        <nav className="site-nav" aria-label="Primary">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              aria-current={active === item.href.slice(1) ? 'true' : undefined}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="site-header-actions">
          <a
            className="header-resume"
            href={LINKS.resume}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="View Satyam Pandey's resume in a new tab"
          >
            <Download size={14} strokeWidth={1.8} aria-hidden="true" />
            <span>Resume</span>
          </a>

          <button
            type="button"
            ref={toggleRef}
            className="menu-toggle"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? 'Close navigation menu' : 'Open navigation menu'}
            onClick={() => setOpen((value) => !value)}
          >
            {open ? <X size={20} strokeWidth={1.7} /> : <Menu size={20} strokeWidth={1.7} />}
            <span>{open ? 'Close' : 'Menu'}</span>
          </button>
        </div>
      </header>

      {open ? (
        <div className="mobile-menu" id="mobile-menu" ref={menuRef} role="dialog" aria-modal="true" aria-label="Navigation">
          <nav aria-label="Mobile">
            {navItems.map((item) => (
              <a key={item.href} href={item.href} onClick={() => setOpen(false)}>
                <span className="mono" aria-hidden="true">{item.index}</span>
                {item.label}
              </a>
            ))}
          </nav>

          <div className="mobile-menu-foot">
            <a
              className="btn btn-signal"
              href={LINKS.resume}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setOpen(false)}
            >
              <Download size={16} strokeWidth={1.8} aria-hidden="true" />
              Download resume
            </a>

            <div className="mobile-menu-socials">
              {SOCIALS.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target={social.href.startsWith('http') ? '_blank' : undefined}
                  rel={social.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                  onClick={() => setOpen(false)}
                >
                  {social.label}
                  <ArrowUpRight size={12} aria-hidden="true" style={{ display: 'inline', marginLeft: 3 }} />
                </a>
              ))}
            </div>

            <p className="mono" style={{ color: 'var(--bone-faint)' }}>
              Nashik, IN · Open to relocate
            </p>
          </div>
        </div>
      ) : null}
    </>
  );
}
