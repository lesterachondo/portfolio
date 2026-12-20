import React from 'react';
import { profile, stackLogos } from '../data/profile';

const Footer = () => {
  return (
    <footer className="site-footer">
      <span>
        © {new Date().getFullYear()} {profile.name}
      </span>
      <div className="footer-stack">
        <span>Built with</span>
        <img src={stackLogos.react} alt="React" />
        <img src={stackLogos.tailwind} alt="Tailwind CSS" />
      </div>
    </footer>
  );
};

export default Footer;
