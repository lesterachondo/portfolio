import React from 'react';

const PageHeader = ({ eyebrow, title, subtitle }) => {
  return (
    <header className="page-header">
      <p className="eyebrow">{eyebrow}</p>
      <h1>{title}</h1>
      {subtitle ? <p>{subtitle}</p> : null}
    </header>
  );
};

export default PageHeader;
