import React, { useEffect, useRef } from 'react';

interface ContourBackgroundProps {
  strokeColor?: string;
  opacity?: number;
  interactive?: boolean;
}

/**
 * Atmospheric topographic / blob contour lines echoing Lando Norris's signature
 * helmet motifs. Gently reacts to pointer coordinates for subtle depth.
 */
export const ContourBackground: React.FC<ContourBackgroundProps> = ({
  strokeColor = '#B4B8A5',
  opacity = 0.28,
  interactive = true
}) => {
  const svgRef = useRef<SVGSVGElement | null>(null);

  useEffect(() => {
    if (!interactive) return;

    const handleMove = (e: MouseEvent) => {
      if (!svgRef.current) return;
      const nx = (e.clientX / window.innerWidth - 0.5) * 24;
      const ny = (e.clientY / window.innerHeight - 0.5) * 18;
      svgRef.current.style.transform = `translate3d(${nx}px, ${ny}px, 0)`;
    };

    window.addEventListener('mousemove', handleMove, { passive: true });
    return () => window.removeEventListener('mousemove', handleMove);
  }, [interactive]);

  return (
    <div className="contour-bg" aria-hidden="true">
      <svg
        ref={svgRef}
        viewBox="0 0 1440 900"
        fill="none"
        preserveAspectRatio="xMidYMid slice"
        style={{ opacity }}
      >
        <path
          d="M-80 180 C 160 60, 390 290, 680 180 C 970 70, 1210 260, 1540 130"
          stroke={strokeColor}
          strokeWidth="1.2"
        />
        <path
          d="M-100 310 C 210 170, 440 420, 740 290 C 1040 160, 1240 390, 1560 250"
          stroke={strokeColor}
          strokeWidth="1.1"
        />
        <path
          d="M-60 470 C 240 350, 520 560, 820 430 C 1120 300, 1290 520, 1540 410"
          stroke={strokeColor}
          strokeWidth="1"
        />
        <path
          d="M-90 640 C 190 520, 480 730, 800 600 C 1120 470, 1300 690, 1550 580"
          stroke={strokeColor}
          strokeWidth="1.15"
        />
        <path
          d="M120 790 C 370 660, 620 840, 960 720 C 1200 635, 1360 780, 1520 720"
          stroke={strokeColor}
          strokeWidth="1"
        />
        {/* Signature organic LN contour loop */}
        <path
          d="M980 120 C 1160 40, 1380 180, 1310 380 C 1240 580, 940 540, 890 360 C 850 220, 840 180, 980 120 Z"
          stroke={strokeColor}
          strokeWidth="1.25"
        />
        <path
          d="M1015 165 C 1150 105, 1310 210, 1255 360 C 1200 505, 985 475, 945 345 C 915 245, 910 210, 1015 165 Z"
          stroke={strokeColor}
          strokeWidth="0.9"
        />
      </svg>
    </div>
  );
};
