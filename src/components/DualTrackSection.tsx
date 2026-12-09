import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { KineticText } from './KineticText';
import { RouteId } from '../data/siteData';

interface DualTrackSectionProps {
  onNavigate: (route: RouteId) => void;
}

export const DualTrackSection: React.FC<DualTrackSectionProps> = ({ onNavigate }) => {
  return (
    <section className="dual-track" aria-label="On Track and Off Track">
      <div className="container">
        <div className="dual-track__grid">
          {/* ON TRACK */}
          <button
            type="button"
            className="portal-card kinetic-trigger"
            onClick={() => onNavigate('on-track')}
            data-cursor="ON TRACK"
          >
            <div className="portal-card__bg">
              <img
                src="https://images.unsplash.com/photo-1504707748692-419802cf939d?auto=format&fit=crop&w=1200&q=80"
                alt="Formula 1 racing on circuit"
                loading="lazy"
              />
              <div className="portal-card__scrim" />
            </div>

            <div className="portal-card__top">
              <span className="portal-card__pill">01 // Racing</span>
              <span className="portal-card__arrow" aria-hidden="true">
                <ArrowUpRight size={20} />
              </span>
            </div>

            <div className="portal-card__bottom">
              <h2 className="display-heading portal-card__title">
                <KineticText text="On Track" hoverColor="#D2FF00" />
              </h2>
              <p className="portal-card__desc">
                Most recent results, career stats, season standings, and highlights
                from trackside across the Formula 1 calendar.
              </p>
              <span className="eyebrow" style={{ color: 'var(--color-lime)' }}>
                <span className="eyebrow-dot" />
                View Telemetry & Wins
              </span>
            </div>
          </button>

          {/* OFF TRACK */}
          <button
            type="button"
            className="portal-card kinetic-trigger"
            onClick={() => onNavigate('off-track')}
            data-cursor="OFF TRACK"
          >
            <div className="portal-card__bg">
              <img
                src="https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=1200&q=80"
                alt="Off track film photography and personal projects"
                loading="lazy"
              />
              <div className="portal-card__scrim" />
            </div>

            <div className="portal-card__top">
              <span className="portal-card__pill">02 // Lifestyle</span>
              <span className="portal-card__arrow" aria-hidden="true">
                <ArrowUpRight size={20} />
              </span>
            </div>

            <div className="portal-card__bottom">
              <h2 className="display-heading portal-card__title">
                <KineticText text="Off Track" hoverColor="#D2FF00" />
              </h2>
              <p className="portal-card__desc">
                Campaigns, shoots, analog photography via lando.jpg, padel tennis,
                LEGO collaborations, and life beyond the cockpit.
              </p>
              <span className="eyebrow" style={{ color: 'var(--color-lime)' }}>
                <span className="eyebrow-dot" />
                Explore Projects
              </span>
            </div>
          </button>
        </div>
      </div>
    </section>
  );
};
