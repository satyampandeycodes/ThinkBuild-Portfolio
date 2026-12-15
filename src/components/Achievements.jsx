import { ArrowUpRight } from 'lucide-react';
import SectionHeading from './SectionHeading';
import Reveal from './Reveal';
import {
  achievementStats,
  certifications,
  leadership,
  highlight,
} from '../data/portfolioData';

export default function Achievements() {
  return (
    <section id="achievements" className="section-dark section-pad">
      <div className="wrap">
        <Reveal>
          <SectionHeading
            index="06"
            label="Achievements"
            title="Consistency, measured."
            note="Problem-solving practice, certifications and the events I have helped run."
          />
        </Reveal>

        <div className="stats-grid">
          {achievementStats.map((stat, index) => (
            <Reveal className="stat" key={stat.label} delay={index * 0.06}>
              <p className="stat-value">
                {stat.value}
                <span>{stat.suffix}</span>
              </p>
              <p className="stat-label">{stat.label}</p>
              <p className="stat-sub mono">{stat.sub}</p>
            </Reveal>
          ))}
        </div>

        <div className="achievements-grid">
          <Reveal className="ach-col" delay={0.04}>
            <p className="ach-title mono">Certifications</p>
            <ul className="ach-list">
              {certifications.map((cert) => (
                <li className="ach-item" key={cert.title}>
                  <h4>{cert.title}</h4>
                  <p>{cert.issuer}</p>
                  <a href={cert.href} target="_blank" rel="noopener noreferrer">
                    Verify
                    <ArrowUpRight size={11} aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal className="ach-col" delay={0.08}>
            <p className="ach-title mono">Leadership</p>
            <ul className="ach-list">
              {leadership.map((item) => (
                <li className="ach-item" key={item.title}>
                  <h4>{item.title}</h4>
                  <p>{item.role} — {item.description}</p>
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal className="ach-col" delay={0.12}>
            <p className="ach-title mono">Beyond coursework</p>
            <ul className="ach-list">
              <li className="ach-item">
                <h4>{highlight.title}</h4>
                <p>{highlight.role} — {highlight.description}</p>
              </li>
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
