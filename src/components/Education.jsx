import { useRef } from 'react';
import SectionHeading from './SectionHeading';
import Reveal from './Reveal';
import useScrollFill from '../hooks/useScrollFill';
import { educationData } from '../data/portfolioData';

export default function Education() {
  const timelineRef = useRef(null);
  useScrollFill(timelineRef);

  return (
    <section id="education" className="section-paper paper section-pad">
      <div className="wrap">
        <Reveal>
          <SectionHeading
            index="06"
            label="Education"
            title="Academic record."
            note="Computer Science at Sandip University, with the school results that led there."
          />
        </Reveal>

        <div className="education-grid">
          <Reveal className="edu-score-block">
            <p className="edu-score">
              {educationData.cgpa}
              <span className="of mono">{educationData.cgpaOutOf}</span>
            </p>
            <p className="edu-score-label mono">Current CGPA</p>
            <p className="edu-score-sub">
              {educationData.degree}
              <br />
              {educationData.school} · {educationData.period}
            </p>
          </Reveal>

          <div className="edu-timeline" ref={timelineRef}>
            <span className="edu-timeline-rail" aria-hidden="true">
              <span className="edu-timeline-fill" />
            </span>

            <ol className="edu-nodes">
              {educationData.rows.map((row, index) => (
                <Reveal as="li" className="edu-node" key={row.degree} delay={index * 0.05}>
                  <span
                    className="edu-node-dot"
                    data-status={row.status === 'In progress' ? 'current' : 'done'}
                    aria-hidden="true"
                  />
                  <div className="edu-node-body">
                    {row.period && row.period !== 'Completed' ? (
                      <p className="edu-node-period mono">{row.period}</p>
                    ) : null}
                    <h3 className="edu-degree">{row.degree}</h3>
                    <p className="edu-school">{row.school}</p>
                    <div className="edu-node-meta">
                      <span className="edu-result">{row.result}</span>
                      <span className="edu-status mono">
                        {row.status === 'In progress' ? 'In progress' : 'Completed'}
                      </span>
                    </div>
                  </div>
                </Reveal>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
