import SectionHeading from './SectionHeading';
import Reveal from './Reveal';
import { educationData } from '../data/portfolioData';

export default function Education() {
  return (
    <section id="education" className="section-paper paper section-pad">
      <div className="wrap">
        <Reveal>
          <SectionHeading
            index="05"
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

          <div className="edu-rows">
            {educationData.rows.map((row, index) => (
              <Reveal className="edu-row" key={row.degree} delay={index * 0.06}>
                <div>
                  <h3 className="edu-degree">{row.degree}</h3>
                  <p className="edu-school">{row.school}</p>
                </div>
                <div className="edu-meta">
                  <p className="edu-period mono">{row.period}</p>
                  <p className="edu-result">{row.result}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
