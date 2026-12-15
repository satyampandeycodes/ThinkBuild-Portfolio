import { ArrowRight, ArrowDown, Download, ArrowUpRight } from 'lucide-react';
import RequestTrace from './RequestTrace';
import Reveal from './Reveal';
import { LINKS, SOCIALS } from '../constants/links';
import { heroFacts, personalInfo } from '../data/portfolioData';

export default function Hero() {
  return (
    <section id="home" className="hero">
      <div className="wrap hero-inner">
        <div className="hero-meta mono">
          <span className="signal">
            <span className="dot" />
            Open to Java backend roles
          </span>
          <span>{personalInfo.coordinates}</span>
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
              <div>
                <p className="hero-role">
                  Java Backend Developer
                  <span className="slash" aria-hidden="true">/</span>
                  B.Tech CSE &rsquo;28
                </p>
                <p className="hero-summary">{personalInfo.shortIntro}</p>
                <a className="hero-journey-link mono" href="#journey">
                  Career atlas
                  <ArrowDown size={12} strokeWidth={1.8} aria-hidden="true" />
                </a>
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
