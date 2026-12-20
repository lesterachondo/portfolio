import React from 'react';
import { Link } from 'react-router-dom';
import { profile } from '../data/profile';
import Reveal from './Reveal';

const Introduction = () => {
  return (
    <section className="hero">
      <Reveal>
        <p className="eyebrow">{profile.greeting}</p>
        <h1>
          {profile.firstName}
          <span>Achondo</span>
        </h1>
        <p className="hero-role">
          And I'm a <strong>{profile.role}</strong>
        </p>
        <p className="hero-copy">{profile.tagline}</p>
        <div className="hero-actions">
          <Link to="/portfolio" className="btn btn-primary">
            View projects
          </Link>
          <Link to="/about" className="btn btn-secondary">
            More about me
          </Link>
        </div>
        <div className="social-row">
          {profile.socials.map((item) => (
            <a
              key={item.label}
              className="social-chip"
              href={item.url}
              target="_blank"
              rel="noreferrer"
            >
              <img src={item.icon} alt="" />
              {item.label}
            </a>
          ))}
        </div>
      </Reveal>

      <Reveal delay={120}>
        <div className="portrait-wrap">
          <div className="portrait-card">
            <img src={profile.photo} alt={profile.name} />
            <div className="portrait-badge">
              <strong>Available for work</strong>
              <span>Full-stack web development</span>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
};

export default Introduction;
