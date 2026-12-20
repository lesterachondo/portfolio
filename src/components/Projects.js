import React from 'react';
import { projects } from '../data/profile';
import PageHeader from './PageHeader';
import Reveal from './Reveal';

const Projects = () => {
  return (
    <section>
      <Reveal>
        <PageHeader
          eyebrow="Portfolio"
          title="Selected work"
          subtitle="Production systems I helped build and maintain. Open a project to visit the live site."
        />
      </Reveal>

      <div className="project-grid">
        {projects.map((item, index) => (
          <Reveal key={item.name} delay={index * 90}>
            <article className="project-card">
              <a className="project-media" href={item.link} target="_blank" rel="noreferrer">
                <img src={item.src} alt={`${item.name} login screen`} />
                <div className="project-overlay">
                  <span className="btn btn-primary">Open live project</span>
                </div>
              </a>
              <div className="project-body">
                <div className="project-kicker">{item.shortName}</div>
                <h2>{item.name}</h2>
                <p>{item.description}</p>
                <div className="chip-row">
                  {item.logos.map((logo) => (
                    <span className="tech-chip" key={logo.name}>
                      <img src={logo.src} alt="" />
                      {logo.name}
                    </span>
                  ))}
                </div>
                <a className="btn btn-secondary" href={item.link} target="_blank" rel="noreferrer">
                  See project
                </a>
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
};

export default Projects;
