import { useRef } from 'react';
import { ArrowUpRight } from 'lucide-react';
import SectionHeading from './SectionHeading';
import Reveal from './Reveal';
import useScrollFill from '../hooks/useScrollFill';
import { experienceData } from '../data/portfolioData';
import { LINKS } from '../constants/links';

export default function Experience() {
  const timelineRef = useRef(null);
  useScrollFill(timelineRef);

  return (
    <section id="experience" className="section-dark section-pad">
      <div className="wrap">
        <Reveal>
          <SectionHeading
            index="03"
            label="Experience"
            title="Where I've shipped."
            note="An internship on a real company website and real client projects — not a simulated environment."
          />
        </Reveal>

        <div className="experience-grid">
          <Reveal className="experience-meta" delay={0.05}>
            <p className="exp-period">{experienceData.period}</p>
            <p className="exp-location">
              {experienceData.location}
              <br />
              On-site · Internship
            </p>
            <span className="exp-status mono">
              <span className="dot" aria-hidden="true" />
              {experienceData.status}
            </span>
          </Reveal>

          <Reveal className="experience-main" delay={0.1}>
            <div className="exp-company-row">
              <h3 className="exp-company">
                {experienceData.company}
                <sup>01</sup>
              </h3>
              <a
                className="text-link"
                href={experienceData.companyUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                thinkbuild.in
                <ArrowUpRight size={13} aria-hidden="true" />
              </a>
            </div>

            <p className="exp-role">{experienceData.role}</p>
            <p className="exp-summary">{experienceData.summary}</p>

            <ol className="exp-points" ref={timelineRef}>
              {experienceData.points.map((point, index) => (
                <li className="exp-point" key={index}>
                  <span className="num">{String(index + 1).padStart(2, '0')}</span>
                  <span>{point}</span>
                </li>
              ))}
            </ol>

            <div className="exp-foot">
              <div className="tag-row">
                {experienceData.stack.map((item) => (
                  <span className="tag" key={item}>
                    {item}
                  </span>
                ))}
              </div>
              <a
                className="text-link"
                href={LINKS.thinkbuild}
                target="_blank"
                rel="noopener noreferrer"
              >
                Visit the site
                <ArrowUpRight size={13} aria-hidden="true" />
              </a>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
