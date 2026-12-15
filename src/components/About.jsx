import { ArrowUpRight } from 'lucide-react';
import SectionHeading from './SectionHeading';
import Reveal from './Reveal';
import profileImg from '../assets/profile.jpg';
import { about } from '../data/portfolioData';
import { LINKS } from '../constants/links';

export default function About() {
  return (
    <section id="about" className="section-paper paper section-pad">
      <div className="wrap">
        <Reveal>
          <SectionHeading
            index="01"
            label="About"
            title="Behind the interface."
            note="A backend-first developer with an eye for the front of the stack — and a habit of asking why something works, not just that it does."
          />
        </Reveal>

        <div className="about-lead">
          <Reveal className="about-statement" as="p">
            I care about the parts of a product that <em>never show up in a screenshot</em> — the service layer,
            the query, the transaction that has to hold.
          </Reveal>
        </div>

        <div className="about-body">
          <Reveal className="about-narrative" delay={0.05}>
            {about.paragraphs.map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}
            <p className="about-signature">Satyam</p>
          </Reveal>

          <Reveal className="about-aside" delay={0.12}>
            <figure className="portrait">
              <img
                src={profileImg}
                alt="Portrait of Satyam Pandey"
                loading="lazy"
                decoding="async"
                width="400"
                height="517"
              />
              <figcaption className="portrait-caption mono">
                <span>Nashik, MH</span>
                <span>2026</span>
              </figcaption>
            </figure>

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
                <dd style={{ display: 'flex', flexWrap: 'wrap', gap: '6px 16px' }}>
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
      </div>
    </section>
  );
}
