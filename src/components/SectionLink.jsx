import React from 'react';

/** A real anchor (so it can be copied or opened) that scrolls smoothly on click. */
const SectionLink = ({ to, onNavigate, children, ...props }) => (
  <a
    href={to === 'top' ? '/' : `/#${to}`}
    onClick={(event) => {
      if (event.metaKey || event.ctrlKey || event.shiftKey) return;
      event.preventDefault();
      onNavigate(to);
    }}
    {...props}
  >
    {children}
  </a>
);

export default SectionLink;
