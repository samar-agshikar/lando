import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { PARTNERS, SOCIAL_CARDS } from '../data/siteData';

export const SocialsAndPartners: React.FC = () => {
  return (
    <section className="socials-section" aria-label="Socials and Partners">
      <div className="container">
        <div className="socials-section__header">
          <div>
            <div className="eyebrow" style={{ marginBottom: '0.85rem' }}>
              <span className="eyebrow-dot" />
              <span>Follow Lando</span>
            </div>
            <h2 className="display-heading" style={{ fontSize: 'var(--text-h2)' }}>
              What’s up on Socials
            </h2>
          </div>

          <p style={{ maxWidth: '34ch', color: 'var(--color-slate)' }}>
            Trackside dispatches, film photography rolls, Quadrant drops, and behind-the-scenes
            access across the season.
          </p>
        </div>

        <div className="socials-grid">
          {SOCIAL_CARDS.map((card) => (
            <a
              key={card.platform}
              href={card.url}
              target="_blank"
              rel="noopener noreferrer"
              className="social-card"
              data-cursor="FOLLOW"
            >
              <img src={card.image} alt={`${card.platform} preview`} loading="lazy" />
              <div className="social-card__overlay">
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    marginBottom: '0.35rem'
                  }}
                >
                  <span
                    style={{
                      fontSize: 'var(--text-micro)',
                      fontWeight: 700,
                      letterSpacing: '0.08em',
                      textTransform: 'uppercase',
                      color: 'var(--color-lime)'
                    }}
                  >
                    {card.platform}
                  </span>
                  <ArrowUpRight size={14} color="#D2FF00" />
                </div>
                <div style={{ fontWeight: 600, fontSize: '0.9rem', marginBottom: '0.2rem' }}>
                  {card.handle}
                </div>
                <p style={{ fontSize: '0.8rem', color: 'var(--color-silver)', lineHeight: 1.4 }}>
                  {card.caption}
                </p>
              </div>
            </a>
          ))}
        </div>

        <div className="partners-marquee">
          <div className="eyebrow">
            <span className="eyebrow-dot" />
            <span>Official Partners & Projects</span>
          </div>

          <div className="partners-grid">
            {PARTNERS.map((partner) => (
              <div key={partner.name} className="partner-tile">
                <span className="partner-tile__name">{partner.name}</span>
                <span className="partner-tile__role">{partner.role}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
