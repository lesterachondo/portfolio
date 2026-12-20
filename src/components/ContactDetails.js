import React from 'react';
import { profile } from '../data/profile';
import PageHeader from './PageHeader';
import Reveal from './Reveal';

const ContactDetails = () => {
  return (
    <section>
      <Reveal>
        <PageHeader
          eyebrow="Contact"
          title="Let's build something useful"
          subtitle="The fastest way to reach me is through LinkedIn or Facebook. I'm open to web development work, collaboration, and new challenges."
        />
      </Reveal>

      <div className="contact-grid">
        {profile.socials.map((item, index) => (
          <Reveal key={item.label} delay={index * 80}>
            <a className="contact-card" href={item.url} target="_blank" rel="noreferrer">
              <img src={item.icon} alt="" />
              <div>
                <h3>{item.label}</h3>
                <p>Open profile and send a message.</p>
              </div>
            </a>
          </Reveal>
        ))}
      </div>
    </section>
  );
};

export default ContactDetails;
