import { useRef } from 'react';
import { ArrowUpRight, ArrowRight, Server, Sparkles } from 'lucide-react';
import SectionHeading from './SectionHeading';
import Reveal from './Reveal';
import useParallax from '../hooks/useParallax';
import { projectsData } from '../data/portfolioData';

function ProjectFrame({ media }) {
  const frameRef = useRef(null);
  useParallax(frameRef);

  return (
    <div className="project-frame mv-frame" ref={frameRef}>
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
  const project = projectsData[0];

  return (
    <section id="projects" className="section-dark section-pad projects">
      <div className="wrap">
        <Reveal>
          <SectionHeading
            index="05"
            label="Selected work"
            title="Built backend-first."
            note="One project, shown end to end: the Spring Boot service I wrote, and the interface connected to it."
          />
        </Reveal>

        <article className={`mv ${project.id}`}>
          <Reveal className="mv-head">
            <p className="project-role mono">
              <span className="idx">{project.number}</span>
              <span aria-hidden="true">/</span>
              <span>{project.role}</span>
              <span aria-hidden="true">·</span>
              <span>{project.year}</span>
            </p>

            <h3 className="mv-title">
              {project.name}
              <span aria-hidden="true">.</span>
            </h3>
            <p className="mv-sub">{project.subtitle}</p>
            <p className="mv-desc">{project.description}</p>

            <div className="mv-links">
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

          <Reveal className="mv-media" delay={0.06}>
            <ProjectFrame media={project.media} />
            <p className="mv-media-cap mono">
              <span className="dot" aria-hidden="true" />
              Live · {project.media.url}
            </p>
          </Reveal>

          <Reveal as="dl" className="mv-stats" delay={0.04}>
            {project.proof.map((item) => (
              <div className="mv-stat" key={item.label}>
                <dt className="mono">{item.label}</dt>
                <dd>{item.value}</dd>
              </div>
            ))}
          </Reveal>

          <div className="mv-split">
            <Reveal className="mv-panel mv-backend">
              <p className="mv-kicker mono">
                <Server size={13} strokeWidth={1.8} aria-hidden="true" />
                Primary contribution — Backend
              </p>
              <h4 className="mv-h">The service is the part I built.</h4>
              <ul className="mv-points">
                {project.backendPoints.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            </Reveal>

            <Reveal className="mv-panel mv-frontend" delay={0.06}>
              <p className="mv-kicker mono">
                <Sparkles size={13} strokeWidth={1.8} aria-hidden="true" />
                Secondary — Interface
              </p>
              <h4 className="mv-h">Connected, not claimed.</h4>
              <ul className="mv-points">
                {project.frontendPoints.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
              <p className="mv-transparency">{project.transparency}</p>
            </Reveal>
          </div>

          <Reveal className="mv-arch" delay={0.04}>
            <div className="mv-arch-head mono">
              <span>{project.architecture.title}</span>
              <span className="mv-arch-url">{project.architecture.url}</span>
            </div>
            <ol className="mv-arch-flow">
              {project.architecture.layers.map((layer, index) => (
                <li className={`mv-layer${layer.name === 'Database' ? ' is-db' : ''}`} key={layer.name}>
                  <span className="mv-layer-index mono">{String(index + 1).padStart(2, '0')}</span>
                  <span className="mv-layer-name">{layer.name}</span>
                  <span className="mv-layer-tech mono">{layer.tech}</span>
                  <span className="mv-layer-detail">{layer.detail}</span>
                </li>
              ))}
            </ol>
            <div className="mv-arch-foot mono">
              <span>Request → validation → transaction → commit</span>
              <span>@Transactional · 404 / 409 / 400</span>
            </div>
          </Reveal>

          <Reveal className="mv-tech" delay={0.03}>
            <p className="mono">Stack</p>
            <div className="tag-row">
              {project.tech.map((item) => (
                <span className="tag" key={item}>
                  {item}
                </span>
              ))}
            </div>
          </Reveal>
        </article>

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
