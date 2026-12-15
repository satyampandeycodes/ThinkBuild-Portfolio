import { ArrowUpRight, ArrowRight } from 'lucide-react';
import SectionHeading from './SectionHeading';
import Reveal from './Reveal';
import { projectsData } from '../data/portfolioData';

function ProjectMedia({ media }) {
  if (media.type === 'layers') {
    return (
      <div className="layer-panel">
        <div className="layer-panel-head mono">
          <span>{media.title}</span>
          <span>{media.url}</span>
        </div>
        <div className="layer-panel-body">
          <div className="layer-flow">
            {media.layers.map((layer, index) => (
              <div
                className={`layer${layer.name === 'Database' ? ' is-db' : ''}`}
                key={layer.name}
              >
                <span className="lnum">{String(index + 1).padStart(2, '0')}</span>
                <span className="lname">{layer.name}</span>
                <span className="ltech">{layer.tech}</span>
              </div>
            ))}
          </div>
          <div className="layer-panel-foot">
            <span>Controller → Service → Repository → DTO</span>
            <span>@Transactional</span>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="project-frame">
      <div className="project-chrome">
        <span className="dot" />
        <span className="dot" />
        <span className="dot" />
        <span className="url">{media.url}</span>
      </div>
      <img
        src={media.main.src}
        alt={media.main.alt}
        loading="lazy"
        decoding="async"
        width="1230"
        height="875"
      />
    </div>
  );
}

export default function Projects() {
  return (
    <section id="projects" className="section-dark section-pad">
      <div className="wrap">
        <Reveal>
          <SectionHeading
            index="04"
            label="Selected work"
            title="Things I've built."
            note="Two live products and the backend service behind one of them — including the parts that only exist in code."
          />
        </Reveal>

        {projectsData.map((project) => (
          <article className="project" key={project.id}>
            <Reveal className="project-media" delay={0.04}>
              <ProjectMedia media={project.media} />
            </Reveal>

            <Reveal className="project-body" delay={0.1}>
              <p className="project-role mono">
                <span className="idx">{project.number}</span>
                <span aria-hidden="true">/</span>
                <span>{project.role}</span>
                <span aria-hidden="true">·</span>
                <span>{project.year}</span>
              </p>

              <h3 className="project-title">{project.name}</h3>
              <p className="project-subtitle">{project.subtitle}</p>
              <p className="project-desc">{project.description}</p>

              <ul className="project-points">
                {project.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>

              <div className="tag-row">
                {project.tech.map((item) => (
                  <span className="tag" key={item}>
                    {item}
                  </span>
                ))}
              </div>

              <div className="project-links">
                {project.links.map((link) => (
                  <a
                    key={link.label}
                    className="text-link"
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {link.label}
                    <ArrowUpRight size={13} aria-hidden="true" />
                  </a>
                ))}
              </div>
            </Reveal>
          </article>
        ))}

        <Reveal className="projects-foot" delay={0.05}>
          <p className="mono">More repositories</p>
          <a
            className="btn btn-line"
            href="https://github.com/satyampandeycodes?tab=repositories"
            target="_blank"
            rel="noopener noreferrer"
          >
            Browse GitHub
            <ArrowRight size={16} strokeWidth={1.8} aria-hidden="true" />
          </a>
        </Reveal>
      </div>
    </section>
  );
}
