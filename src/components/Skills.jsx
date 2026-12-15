import SectionHeading from './SectionHeading';
import Reveal from './Reveal';
import { skillFoundations, skillGroups } from '../data/portfolioData';

export default function Skills() {
  return (
    <section id="skills" className="section-paper paper section-pad">
      <div className="wrap">
        <Reveal>
          <SectionHeading
            index="04"
            label="Stack"
            title="The tools I reach for."
            note="Grouped by where they sit in the stack. No percentage bars — just the things I have actually worked with."
          />
        </Reveal>

        <div className="skill-table">
          {skillGroups.map((group, index) => (
            <Reveal
              as="div"
              className="skill-row"
              key={group.title}
              delay={index * 0.04}
            >
              <span className="skill-index">{group.index}</span>
              <h3 className="skill-title">{group.title}</h3>
              <ul className="skill-items">
                {group.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>

        <Reveal className="foundations" delay={0.05}>
          <p className="foundations-label mono">Core foundations</p>
          <ul className="foundations-list">
            {skillFoundations.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
