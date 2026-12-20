import React from 'react';
import { about } from '../data/profile';
import PageHeader from './PageHeader';
import Reveal from './Reveal';

const AboutDetails = () => {
  return (
    <section>
      <Reveal>
        <PageHeader
          eyebrow="About"
          title={about.header}
          subtitle={about.intro}
        />
      </Reveal>

      <div className="about-grid">
        <Reveal>
          <article className="panel">
            {about.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </article>
        </Reveal>

        <div>
          <div className="highlight-grid">
            {about.highlights.map((item, index) => (
              <Reveal key={item.title} delay={index * 70}>
                <article className="highlight-card">
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </div>

      <div className="timeline">
        {about.timeline.map((item, index) => (
          <Reveal key={item.title} delay={index * 60}>
            <article className="timeline-item">
              <span>{item.year}</span>
              <div>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
};

export default AboutDetails;
