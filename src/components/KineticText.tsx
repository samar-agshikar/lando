import React from 'react';

interface KineticTextProps {
  text: string;
  className?: string;
  hoverColor?: string;
}

/**
 * Recreates landonorris.com's signature staggered character-roll hover animation.
 * Each glyph lives in an overflow-clipped slot with a cloned counterpart beneath it,
 * shifting upward in a wave along cubic-bezier(0.65, 0.05, 0, 1).
 */
export const KineticText: React.FC<KineticTextProps> = ({
  text,
  className = '',
  hoverColor
}) => {
  const chars = Array.from(text);

  return (
    <span
      className={`kinetic-text ${className}`}
      style={
        hoverColor
          ? ({ '--kinetic-hover-color': hoverColor } as React.CSSProperties)
          : undefined
      }
      aria-label={text}
    >
      {chars.map((char, idx) => (
        <span
          key={`${char}-${idx}`}
          className="kinetic-char-wrap"
          aria-hidden="true"
          style={{ '--char-index': idx } as React.CSSProperties}
        >
          <span className="kinetic-char kinetic-char--base">
            {char === ' ' ? '\u00A0' : char}
          </span>
          <span className="kinetic-char kinetic-char--clone">
            {char === ' ' ? '\u00A0' : char}
          </span>
        </span>
      ))}
    </span>
  );
};
