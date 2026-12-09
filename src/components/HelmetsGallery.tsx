import React, { useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ArrowUpRight } from 'lucide-react';
import { ContourBackground } from './ContourBackground';
import { HelmetCanvas } from './HelmetCanvas';
import { KineticText } from './KineticText';
import { HELMETS, HelmetItem } from '../data/siteData';

export const HelmetsGallery: React.FC = () => {
  const [selectedYear, setSelectedYear] = useState<string>('ALL');
  const [activeHelmet, setActiveHelmet] = useState<HelmetItem | null>(null);

  const years = ['ALL', '2025', '2024', '2019'];

  const filteredHelmets = useMemo(() => {
    if (selectedYear === 'ALL') return HELMETS;
    return HELMETS.filter((h) => h.year === selectedYear);
  }, [selectedYear]);

  return (
    <section
      id="helmets"
      className="helmets-section"
      data-header-theme="dark"
      aria-label="Helmets Hall of Fame"
    >
      <ContourBackground strokeColor="#D2FF00" opacity={0.1} interactive={false} />

      <div className="container">
        <div className="helmets-section__header">
          <div>
            <div className="eyebrow" style={{ color: 'var(--color-lime)', marginBottom: '1rem' }}>
              <span className="eyebrow-dot" />
              <span>Archive // 2019 — 2025</span>
            </div>
            <h2 className="display-heading helmets-section__title">
              Helmets <span>Hall of Fame</span>
            </h2>
          </div>

          <p className="helmets-section__intro">
            From his iconic fluro blobs to innovative one-off Grand Prix designs,
            click any helmet to inspect its 360° livery and race weekend story.
          </p>
        </div>

        <div className="helmet-filters" role="tablist" aria-label="Filter helmets by season">
          {years.map((year) => (
            <button
              key={year}
              type="button"
              role="tab"
              aria-selected={selectedYear === year}
              className={`filter-pill ${selectedYear === year ? 'filter-pill--active' : ''}`}
              onClick={() => setSelectedYear(year)}
            >
              {year === 'ALL' ? 'All Editions' : `Season ${year}`}
            </button>
          ))}
        </div>

        <motion.div layout className="helmets-grid">
          <AnimatePresence mode="popLayout">
            {filteredHelmets.map((helmet, idx) => (
              <motion.button
                key={helmet.id}
                layout
                type="button"
                className="helmet-card"
                onClick={() => setActiveHelmet(helmet)}
                data-cursor="INSPECT"
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.94 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.55,
                  delay: (idx % 4) * 0.06,
                  ease: [0.65, 0.05, 0, 1]
                }}
              >
                <div className="helmet-card__top">
                  <span>{String(idx + 1).padStart(2, '0')}</span>
                  <span>{helmet.gp.split(' ')[0]}</span>
                </div>

                <div className="helmet-card__visual">
                  <HelmetCanvas helmet={helmet} interactive={false} compact />
                </div>

                <div className="helmet-card__bottom">
                  <span className="helmet-card__name">{helmet.name}</span>
                  <span className="helmet-card__year">{helmet.year}</span>
                </div>
              </motion.button>
            ))}
          </AnimatePresence>
        </motion.div>

        <div style={{ marginTop: '3rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem', position: 'relative', zIndex: 2 }}>
          <span style={{ fontSize: 'var(--text-micro)', textTransform: 'uppercase', letterSpacing: '0.09em', color: 'var(--color-sage)' }}>
            Collector Mini Helmets Available in 1:2 & 1:5 Scale
          </span>

          <a
            href="https://landonorris.store"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-lime kinetic-trigger"
            data-cursor="SHOP"
          >
            <KineticText text="Visit Lando Store" />
            <ArrowUpRight size={16} />
          </a>
        </div>
      </div>

      {/* Interactive 360° Helmet Inspector Modal */}
      <AnimatePresence>
        {activeHelmet && (
          <motion.div
            className="modal-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveHelmet(null)}
          >
            <motion.div
              className="helmet-modal"
              role="dialog"
              aria-modal="true"
              aria-label={`${activeHelmet.name} ${activeHelmet.year} Helmet Details`}
              initial={{ scale: 0.94, y: 24, opacity: 0 }}
              animate={{
                scale: 1,
                y: 0,
                opacity: 1,
                transition: { duration: 0.45, ease: [0.65, 0.05, 0, 1] }
              }}
              exit={{ scale: 0.96, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="helmet-modal__stage">
                <HelmetCanvas helmet={activeHelmet} interactive locked />
                <div
                  style={{
                    position: 'absolute',
                    bottom: '1rem',
                    left: '1.25rem',
                    fontSize: 'var(--text-micro)',
                    textTransform: 'uppercase',
                    letterSpacing: '0.08em',
                    color: 'var(--color-lime)',
                    pointerEvents: 'none'
                  }}
                >
                  Drag Helmet to Inspect 360°
                </div>
              </div>

              <div className="helmet-modal__info">
                <div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
                    <span className="eyebrow" style={{ color: 'var(--color-lime)' }}>
                      <span className="eyebrow-dot" />
                      Season {activeHelmet.year}
                    </span>
                    <button
                      type="button"
                      onClick={() => setActiveHelmet(null)}
                      aria-label="Close helmet inspector"
                      style={{
                        width: 36,
                        height: 36,
                        borderRadius: '50%',
                        border: '1px solid var(--color-border-dark)',
                        display: 'inline-flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        color: 'var(--color-warm-mist)'
                      }}
                    >
                      <X size={18} />
                    </button>
                  </div>

                  <h3 className="display-heading" style={{ fontSize: 'clamp(2.2rem, 4vw, 3.2rem)', marginBottom: '1rem' }}>
                    {activeHelmet.name}
                  </h3>
                  <p style={{ color: 'var(--color-sage)', lineHeight: 1.6 }}>
                    {activeHelmet.story}
                  </p>
                </div>

                <div className="helmet-modal__specs">
                  <div>
                    <div className="telemetry-cell__label" style={{ color: 'var(--color-sage)' }}>
                      Event
                    </div>
                    <div style={{ fontWeight: 600, marginTop: '0.2rem' }}>{activeHelmet.gp}</div>
                  </div>
                  <div>
                    <div className="telemetry-cell__label" style={{ color: 'var(--color-sage)' }}>
                      Surface Finish
                    </div>
                    <div style={{ fontWeight: 600, marginTop: '0.2rem' }}>{activeHelmet.finish}</div>
                  </div>
                </div>

                <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
                  <a
                    href="https://landonorris.store"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-lime kinetic-trigger"
                  >
                    <KineticText text="Mini Helmet Store" />
                    <ArrowUpRight size={15} />
                  </a>
                  <button
                    type="button"
                    className="btn-outline-light"
                    onClick={() => setActiveHelmet(null)}
                  >
                    Back to Archive
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
