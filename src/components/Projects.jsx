import { useRef } from 'react';
import { ArrowUpRight, ArrowRight } from 'lucide-react';
import SectionHeading from './SectionHeading';
import Reveal from './Reveal';
import useParallax from '../hooks/useParallax';
import { projectsData } from '../data/portfolioData';

function ProjectFrame({ media, className = '' }) {
  const frameRef = useRef(null);
  useParallax(frameRef);

  return (
    <div className={`project-frame ${className}`.trim()} ref={frameRef}>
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

function ProjectLinks({ links }) {
  return (
    <div className="project-links">
      {links.map((link) => (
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
  );
}

export default function Projects() {
  const [project, thinkbuild] = projectsData;

  return (
    <section id="projects" className="section-dark section-pad projects">
      <div className="wrap">
        <Reveal>
          <SectionHeading
            index="05"
            label="Selected work"
            title="Built backend-first."
            note="Two projects: the full-stack booking platform I built backend-first, and the company website I helped rebuild during my internship."
          />
        </Reveal>

        <article className="project mv-project">
          <Reveal className="project-media" delay={0.05}>
            <ProjectFrame media={project.media} className="mv-frame" />
            <p className="mv-media-cap mono">
              <span className="dot" aria-hidden="true" />
              Live · {project.media.url}
            </p>
          </Reveal>

          <Reveal className="project-body" delay={0.02}>
            <p className="project-role mono">
              <span className="idx">{project.number}</span>
              <span aria-hidden="true">/</span>
              <span>{project.role}</span>
              <span aria-hidden="true">·</span>
              <span>{project.year}</span>
            </p>

            <h3 className="project-title">
              {project.name}
              <span aria-hidden="true">.</span>
            </h3>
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

            <ProjectLinks links={project.links} />
          </Reveal>
        </article>

        {thinkbuild ? (
          <article className="project tb-project">
            <Reveal className="project-media" delay={0.04}>
              <ProjectFrame media={thinkbuild.media} className="tb-frame" />
              <p className="mv-media-cap mono">
                <span className="dot" aria-hidden="true" />
                Live · {thinkbuild.media.url}
              </p>
            </Reveal>

            <Reveal className="project-body" delay={0.02}>
              <p className="project-role mono">
                <span className="idx">{thinkbuild.number}</span>
                <span aria-hidden="true">/</span>
                <span>{thinkbuild.role}</span>
                <span aria-hidden="true">·</span>
                <span>{thinkbuild.year}</span>
              </p>

              <h3 className="project-title">
                {thinkbuild.name}
                <span aria-hidden="true">.</span>
              </h3>
              <p className="project-subtitle">{thinkbuild.subtitle}</p>
              <p className="project-desc">{thinkbuild.description}</p>

              <ul className="project-points">
                {thinkbuild.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>

              <div className="tag-row">
                {thinkbuild.tech.map((item) => (
                  <span className="tag" key={item}>
                    {item}
                  </span>
                ))}
              </div>

              <ProjectLinks links={thinkbuild.links} />
            </Reveal>
          </article>
        ) : null}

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
