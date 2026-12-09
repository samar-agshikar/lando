import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowDownRight, Lock, Unlock } from 'lucide-react';
import { ContourBackground } from './ContourBackground';
import { HelmetCanvas } from './HelmetCanvas';
import { KineticText } from './KineticText';
import { HELMETS, RouteId } from '../data/siteData';

interface HeroProps {
  onNavigate: (route: RouteId, hash?: string) => void;
}

export const Hero: React.FC<HeroProps> = ({ onNavigate }) => {
  const [selectedHelmetIdx, setSelectedHelmetIdx] = useState(2); // Season Fluro default
  const [locked, setLocked] = useState(false);

  const featuredHelmets = HELMETS.slice(0, 4);
  const activeHelmet = featuredHelmets[selectedHelmetIdx] || HELMETS[0];

  return (
    <section className="hero" aria-label="Hero">
      <ContourBackground strokeColor="#B4B8A5" opacity={0.34} />

      <div className="container hero__grid">
        {/* Left: Interactive Helmet Stage */}
        <motion.div
          className={`hero__stage ${locked ? 'hero__stage--locked' : ''}`}
          initial={{ opacity: 0, y: 36 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, ease: [0.65, 0.05, 0, 1] }}
        >
          <ContourBackground strokeColor="#D2FF00" opacity={0.14} interactive={false} />

          <div className="hero__stage-header">
            <span className="hero__stage-tag">
              {activeHelmet.name} // {activeHelmet.year}
            </span>

            <button
              type="button"
              className="hero__lock-btn"
              onClick={() => setLocked((prev) => !prev)}
            >
              {locked ? <Unlock size={13} /> : <Lock size={13} />}
              <span>{locked ? 'Back to scroll' : 'Tap to lock'}</span>
            </button>
          </div>

          <div className="hero__canvas-wrap">
            <HelmetCanvas helmet={activeHelmet} interactive locked={locked} />
          </div>

          <div className="hero__stage-footer">
            <span className="hero__stage-tag">
              {locked ? 'Drag to rotate helmet' : 'McLaren F1 Since 2019'}
            </span>

            <div className="hero__livery-switcher" role="group" aria-label="Switch helmet livery">
              {featuredHelmets.map((item, idx) => (
                <button
                  key={item.id}
                  type="button"
                  className={`hero__swatch ${
                    idx === selectedHelmetIdx ? 'hero__swatch--active' : ''
                  }`}
                  style={{ backgroundColor: item.baseColor }}
                  onClick={() => setSelectedHelmetIdx(idx)}
                  aria-label={`View ${item.name} ${item.year} helmet`}
                  title={`${item.name} (${item.year})`}
                />
              ))}
            </div>
          </div>
        </motion.div>

        {/* Right: Editorial Typography & Direct Actions */}
        <div className="hero__copy">
          <motion.div
            className="eyebrow"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.1, ease: [0.65, 0.05, 0, 1] }}
          >
            <span className="eyebrow-dot" />
            <span>McLaren Formula 1 Driver — Since 2019</span>
          </motion.div>

          <motion.h1
            className="display-heading hero__title"
            initial={{ opacity: 0, y: 34 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.18, ease: [0.65, 0.05, 0, 1] }}
          >
            Lando
            <br />
            <span className="hero__title-accent">Norris</span>
          </motion.h1>

          <motion.p
            className="hero__subtitle"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.28, ease: [0.65, 0.05, 0, 1] }}
          >
            Redefining limits, fighting for wins, bringing it all in all ways.
            Defining a legacy in Formula 1 on and off the track.
          </motion.p>

          <motion.div
            className="hero__cta-row"
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.36, ease: [0.65, 0.05, 0, 1] }}
          >
            <button
              type="button"
              className="btn-lime kinetic-trigger"
              onClick={() => onNavigate('on-track')}
              data-cursor="TELEMETRY"
            >
              <KineticText text="Explore On Track" />
              <ArrowDownRight size={17} />
            </button>

            <button
              type="button"
              className="btn-outline-dark kinetic-trigger"
              onClick={() => onNavigate('home', 'helmets')}
              data-cursor="GALLERY"
            >
              <KineticText text="Helmets Hall of Fame" />
            </button>
          </motion.div>
        </div>
      </div>

      {/* Bottom Race Telemetry Strip */}
      <div className="container">
        <div className="hero__telemetry-strip">
          <div className="telemetry-cell">
            <span className="telemetry-cell__label">Latest Race</span>
            <span className="telemetry-cell__value">Abu Dhabi GP</span>
          </div>
          <div className="telemetry-cell">
            <span className="telemetry-cell__label">Circuit</span>
            <span className="telemetry-cell__value">Yas Marina</span>
          </div>
          <div className="telemetry-cell">
            <span className="telemetry-cell__label">F1 Career Podiums</span>
            <span className="telemetry-cell__value">49+ Podiums</span>
          </div>
          <div className="telemetry-cell">
            <span className="telemetry-cell__label">Team</span>
            <span className="telemetry-cell__value">McLaren F1</span>
          </div>
        </div>
      </div>
    </section>
  );
};
