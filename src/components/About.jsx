import { ArrowUpRight } from 'lucide-react';
import SectionHeading from './SectionHeading';
import Reveal from './Reveal';
import profileImg from '../assets/profile.jpg';
import { about } from '../data/portfolioData';
import { LINKS } from '../constants/links';

export default function About() {
  return (
    <section id="about" className="section-paper paper section-pad about">
      <div className="wrap">
        <Reveal>
          <SectionHeading
            index="01"
            label="About"
            title="Behind the interface."
            note="A backend-first developer with an eye for the front of the stack — and a habit of asking why something works, not just that it does."
          />
        </Reveal>

        <div className="about-story">
          <div className="about-sticky">
            <Reveal as="p" className="about-statement">
              {about.statement[0]}
              <br />
              <em>{about.statement[1]}</em>
            </Reveal>

            <Reveal className="about-portrait" delay={0.08}>
              <figure className="portrait">
                <span className="portrait-media">
                  <img
                    src={profileImg}
                    alt="Portrait of Satyam Pandey"
                    loading="lazy"
                    decoding="async"
                    width="400"
                    height="517"
                  />
                </span>
                <figcaption className="portrait-caption mono">
                  <span>Nashik, MH</span>
                  <span>2026</span>
                </figcaption>
              </figure>
              <p className="about-signature">Satyam</p>
            </Reveal>
          </div>

          <div className="about-copy">
            {about.paragraphs.map((paragraph, index) => (
              <Reveal as="div" className="about-para" key={paragraph.slice(0, 24)} delay={0.02}>
                <span className="about-para-index mono">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <p>{paragraph}</p>
              </Reveal>
            ))}
          </div>
        </div>

        <Reveal className="about-facts-wrap" delay={0.04}>
          <dl className="about-facts">
            {about.facts.map((fact) => (
              <div className="about-fact" key={fact.label}>
                <dt className="mono">{fact.label}</dt>
                <dd>
                  {fact.value}
                  <span>{fact.sub}</span>
                </dd>
              </div>
            ))}
            <div className="about-fact">
              <dt className="mono">Find me</dt>
              <dd className="about-find">
                <a className="text-link" href={LINKS.github} target="_blank" rel="noopener noreferrer">
                  GitHub
                  <ArrowUpRight size={12} aria-hidden="true" />
                </a>
                <a className="text-link" href={LINKS.linkedin} target="_blank" rel="noopener noreferrer">
                  LinkedIn
                  <ArrowUpRight size={12} aria-hidden="true" />
                </a>
              </dd>
            </div>
          </dl>
        </Reveal>
      </div>
    </section>
  );
}
