import React from 'react';
import useReveal from '../hooks/useReveal';

const Reveal = ({ children, className = '', delay = 0 }) => {
  const [ref, visible] = useReveal();

  return (
    <div
      ref={ref}
      className={`reveal ${visible ? 'is-visible' : ''} ${className}`.trim()}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
};

export default Reveal;
