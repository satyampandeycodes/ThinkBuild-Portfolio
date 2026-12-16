import { lazy, Suspense, useEffect, useState } from 'react';
import { ArrowRight, Download, ArrowUpRight } from 'lucide-react';
import RequestTrace from './RequestTrace';
import Reveal from './Reveal';
import { LINKS, SOCIALS } from '../constants/links';
import { heroFacts, personalInfo } from '../data/portfolioData';

const GlobeScene = lazy(() => import('./GlobeScene'));
const DESKTOP_QUERY = '(min-width: 1024px)';
const MOTION_QUERY = '(prefers-reduced-motion: reduce)';

export default function Hero() {
  const [introLead, introTail] = personalInfo.shortIntro.split(' — ');
  const [desktop, setDesktop] = useState(
    () => window.matchMedia(DESKTOP_QUERY).matches
  );
  const [reduced, setReduced] = useState(
    () => window.matchMedia(MOTION_QUERY).matches
  );

  useEffect(() => {
    /* The hero visual only exists above the desktop breakpoint, so the globe
       is mounted to match it instead of rendering a hidden WebGL context. */
    const wide = window.matchMedia(DESKTOP_QUERY);
    const motion = window.matchMedia(MOTION_QUERY);
    const onWide = () => setDesktop(wide.matches);
    const onMotion = () => setReduced(motion.matches);
    wide.addEventListener('change', onWide);
    motion.addEventListener('change', onMotion);
    return () => {
      wide.removeEventListener('change', onWide);
      motion.removeEventListener('change', onMotion);
    };
  }, []);

  return (
    <section id="home" className="hero">
      <div className="wrap hero-inner">
        <div className="hero-meta mono">
          <span className="signal">
            <span className="dot" />
            Open to Java backend roles
          </span>
          <span>Nashik, India · IST</span>
        </div>

        <div className="hero-grid">
          <div className="hero-copy">
            <h1 className="hero-title">
              <span className="hero-line">
                <span className="hero-line-inner">{personalInfo.firstName}</span>
              </span>
              <span className="hero-line">
                <span className="hero-line-inner">
                  <span className="last">{personalInfo.lastName}</span>
                  <span className="hero-stop" aria-hidden="true" />
                </span>
              </span>
            </h1>

            <div className="hero-rule" />

            <div className="hero-lede">
              <div className="hero-role-wrap">
                <p className="hero-role">
                  Java Backend Developer
                  <span className="slash" aria-hidden="true">/</span>
                  <span className="hero-role-degree">B.Tech CSE &rsquo;28</span>
                </p>
                <p className="hero-summary">
                  <span className="hero-summary-lead">{introLead}</span>
                  {introTail ? <span className="hero-summary-tail"> — {introTail}</span> : null}
                </p>
              </div>

              <div className="hero-actions">
                <div className="hero-ctas">
                  <a className="btn btn-solid" href="#projects">
                    View projects
                    <ArrowRight size={16} strokeWidth={1.8} aria-hidden="true" />
                  </a>
                  <a className="btn btn-line" href={LINKS.resume} download="Satyam_Pandey_Resume.pdf">
                    <Download size={16} strokeWidth={1.8} aria-hidden="true" />
                    Download resume
                  </a>
                </div>

                <div className="hero-socials">
                  {SOCIALS.map((social) => (
                    <a
                      key={social.label}
                      href={social.href}
                      target={social.href.startsWith('http') ? '_blank' : undefined}
                      rel={social.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                    >
                      {social.label}
                      <ArrowUpRight size={12} strokeWidth={1.8} aria-hidden="true" />
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="hero-visual" aria-hidden="true">
            <span className="hero-globe-placeholder" />
            {desktop ? (
              <Suspense fallback={null}>
                <GlobeScene mode="hero" reducedMotion={reduced} />
              </Suspense>
            ) : null}
          </div>

          <Reveal className="hero-trace" delay={0.35}>
            <RequestTrace />
          </Reveal>
        </div>

        <dl className="hero-facts">
          {heroFacts.map((fact) => (
            <div key={fact.label}>
              <dt className="hero-fact-label mono">{fact.label}</dt>
              <dd className="hero-fact-value">
                {fact.value}
                <span>{fact.sub}</span>
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
