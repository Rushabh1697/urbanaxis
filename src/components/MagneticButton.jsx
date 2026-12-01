import React, { useRef, useState } from 'react';

const MagneticButton = ({ text, className, href, onClick, children }) => {
  const ref = useRef(null);
  const [position, setPosition] = useState({ x: 0, y: 0 });

  const handleMouse = (e) => {
    const { clientX, clientY } = e;
    if (!ref.current) return;
    const { height, width, left, top } = ref.current.getBoundingClientRect();
    const middleX = clientX - (left + width / 2);
    const middleY = clientY - (top + height / 2);
    setPosition({ x: middleX * 0.2, y: middleY * 0.2 });
  };

  const reset = () => setPosition({ x: 0, y: 0 });

  const Component = href ? 'a' : 'button';

  return (
    <Component
      href={href}
      ref={ref}
      onMouseMove={handleMouse}
      onMouseLeave={reset}
      onClick={onClick}
      className={`${className} transform transition-transform duration-200 ease-out`}
      style={{ transform: `translate(${position.x}px, ${position.y}px)` }}
    >
      <span className="relative z-10 font-label-sm text-xs md:text-sm uppercase tracking-[0.25em] text-on-surface group-hover:text-surface transition-colors duration-500 font-semibold">
        {text}
      </span>
      {children}
    </Component>
  );
};

export default MagneticButton;
