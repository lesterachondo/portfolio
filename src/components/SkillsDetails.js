import React, { useMemo, useState } from 'react';
import { skillCategories, skills } from '../data/profile';
import PageHeader from './PageHeader';
import Reveal from './Reveal';

const skillNotes = {
  HTML: 'Semantic structure for accessible, well-organized pages.',
  CSS: 'Layout, responsive design, and visual polish across screen sizes.',
  Bootstrap: 'Used on earlier production systems for consistent UI components.',
  Tailwind: 'Utility-first styling for faster interface work, including this portfolio.',
  JavaScript: 'Interactive behavior and client-side logic for web applications.',
  TypeScript: 'Typed JavaScript for safer, more maintainable front-end and full-stack code.',
  jQuery: 'DOM interactions used in maintained CodeIgniter projects.',
  React: 'Component-based interfaces with reusable, maintainable structure.',
  'Vue.js': 'Component-based front-end framework for building interactive interfaces.',
  PHP: 'Server-side application logic for full-stack systems.',
  CodeIgniter: 'MVC framework used to build and maintain production web apps.',
  Laravel: 'Modern PHP framework for structured back-end application work.',
  Twig: 'Templating for cleaner server-rendered views.',
  'RESTful API': 'Connecting front-end interfaces with back-end services.',
  MySQL: 'Relational data modeling and queries for application storage.',
  PostgreSQL: 'Relational database work for structured application data and queries.',
  Oracle: 'Enterprise relational database experience for application data and reporting.',
  'SQL Server': 'Microsoft SQL Server for relational data storage, queries, and application backends.',
  'AI Coding': 'Using AI coding tools to draft, review, and speed up development work.',
};

const SkillsDetails = () => {
  const [category, setCategory] = useState('All');
  const [selected, setSelected] = useState(skills[0].name);

  const visibleSkills = useMemo(
    () => (category === 'All' ? skills : skills.filter((item) => item.category === category)),
    [category]
  );

  const activeSkill = skills.find((item) => item.name === selected) || visibleSkills[0];

  return (
    <section>
      <Reveal>
        <PageHeader
          eyebrow="Skills"
          title="Tools I use to ship work"
          subtitle="Filter by area, then select a skill to see how I apply it."
        />
      </Reveal>

      <div className="filter-row">
        {skillCategories.map((item) => (
          <button
            key={item}
            type="button"
            className={`filter-btn ${category === item ? 'is-active' : ''}`}
            onClick={() => {
              setCategory(item);
              const next = item === 'All' ? skills[0] : skills.find((skill) => skill.category === item);
              if (next) setSelected(next.name);
            }}
          >
            {item}
          </button>
        ))}
      </div>

      <div className="skill-grid">
        {visibleSkills.map((item, index) => (
          <Reveal key={item.name} delay={index * 40}>
            <button
              type="button"
              className={`skill-card is-visible ${selected === item.name ? 'is-selected' : ''}`}
              onClick={() => setSelected(item.name)}
            >
              <div className="skill-top">
                <img src={item.src} alt="" />
                <h3>{item.name}</h3>
              </div>
              <div className="skill-meta">
                <span>{item.category}</span>
                <span>{item.value}%</span>
              </div>
              <div className="skill-bar" aria-hidden="true">
                <span style={{ '--level': `${item.value}%` }} />
              </div>
            </button>
          </Reveal>
        ))}
      </div>

      {activeSkill ? (
        <div className="skill-detail">
          <strong>{activeSkill.name}</strong>
          <p style={{ margin: '8px 0 0', color: 'var(--muted)' }}>
            {skillNotes[activeSkill.name]} Self-rated proficiency: {activeSkill.value}%.
          </p>
        </div>
      ) : null}
    </section>
  );
};

export default SkillsDetails;
