import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { COLLAGE_PHOTOS } from '../data/siteData';

gsap.registerPlugin(ScrollTrigger);

/**
 * Editorial "Message from Lando" section featuring:
 * - Monumental Brier-inspired headline reveal
 * - Scroll-scrubbed SVG stroke-draw signature animation
 * - Asymmetric floating parallax photo collage
 */
export const SignatureSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const sigPathRef = useRef<SVGPathElement | null>(null);
  const sigUnderlineRef = useRef<SVGPathElement | null>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Signature SVG stroke draw synced to scroll
      [sigPathRef.current, sigUnderlineRef.current].forEach((pathEl, idx) => {
        if (!pathEl) return;
        const length = pathEl.getTotalLength();
        gsap.set(pathEl, {
          strokeDasharray: length,
          strokeDashoffset: length
        });

        gsap.to(pathEl, {
          strokeDashoffset: 0,
          ease: 'none',
          scrollTrigger: {
            trigger: '.signature-box',
            start: idx === 0 ? 'top 82%' : 'top 66%',
            end: idx === 0 ? 'bottom 45%' : 'bottom 35%',
            scrub: 0.7
          }
        });
      });

      // Parallax drift on collage photography
      gsap.utils.toArray<HTMLElement>('.collage-card').forEach((card) => {
        const speed = Number(card.dataset.speed || 0);
        gsap.to(card, {
          y: speed,
          ease: 'none',
          scrollTrigger: {
            trigger: '.collage-grid',
            start: 'top bottom',
            end: 'bottom top',
            scrub: true
          }
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="manifesto" aria-label="Message from Lando">
      <div className="container">
        <div className="manifesto__header">
          <div className="eyebrow">
            <span className="eyebrow-dot" />
            <span>Message from Lando</span>
          </div>

          <h2 className="display-heading manifesto__statement">
            Redefining limits, fighting for wins, bringing it all in all ways.
          </h2>
        </div>

        <div className="manifesto__signature-row">
          <div style={{ fontSize: 'var(--text-micro)', textTransform: 'uppercase', letterSpacing: '0.09em', color: 'var(--color-slate)' }}>
            McLaren F1 Since 2019
            <br />
            Bristol → Global Grid
          </div>

          <div className="signature-box">
            <svg
              className="signature-svg"
              viewBox="0 0 380 120"
              fill="none"
              aria-label="Lando Norris signature"
            >
              <path
                ref={sigPathRef}
                d="M18 92 C 32 48, 48 16, 56 14 C 60 13, 44 68, 42 86 C 41 96, 66 86, 86 72 C 98 64, 114 48, 112 62 C 110 78, 128 74, 146 56 C 160 42, 166 78, 184 68 C 204 56, 214 26, 224 22 C 232 19, 212 88, 226 84 C 242 79, 258 46, 274 52 C 288 58, 282 82, 304 74 C 324 66, 344 42, 362 46"
                stroke="#111111"
                strokeWidth="3.2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                ref={sigUnderlineRef}
                d="M28 106 C 122 94, 240 88, 354 96"
                stroke="#D2FF00"
                strokeWidth="5"
                strokeLinecap="round"
              />
            </svg>
          </div>

          <p className="manifesto__quote">
            “It doesn’t matter where you start, it’s how you progress from there.”
          </p>
        </div>

        <div className="collage-grid">
          {COLLAGE_PHOTOS.map((photo, index) => (
            <figure
              key={photo.id}
              className={`collage-card collage-card--${index + 1}`}
              data-speed={photo.parallaxSpeed}
            >
              <img
                src={photo.src}
                alt={photo.alt}
                className="collage-card__img"
                loading="lazy"
              />
              <figcaption className="collage-card__caption">
                {photo.location} <span>{photo.year}</span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
};
