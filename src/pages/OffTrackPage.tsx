import React from 'react';
import { motion } from 'framer-motion';
import { ContourBackground } from '../components/ContourBackground';
import { SocialsAndPartners } from '../components/SocialsAndPartners';
import { OFF_TRACK_PROJECTS } from '../data/siteData';

export const OffTrackPage: React.FC = () => {
  return (
    <div>
      {/* Editorial Light Subpage Hero */}
      <section className="subpage-hero subpage-hero--light">
        <ContourBackground strokeColor="#B4B8A5" opacity={0.34} />

        <div className="container" style={{ position: 'relative', zIndex: 2 }}>
          <div className="eyebrow" style={{ marginBottom: '1.1rem' }}>
            <span className="eyebrow-dot" />
            <span>Off-Track // Lifestyle, Photography & Personal Projects</span>
          </div>

          <motion.h1
            className="display-heading"
            style={{ fontSize: 'var(--text-hero)', maxWidth: '13ch' }}
            initial={{ opacity: 0, y: 32 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, ease: [0.65, 0.05, 0, 1] }}
          >
            Beyond the{' '}
            <span className="hero__title-accent">cockpit.</span>
          </motion.h1>

          <p style={{ maxWidth: '50ch', color: 'var(--color-slate)', marginTop: '1.5rem', fontSize: 'var(--text-lead)' }}>
            From 35mm photography through lando.jpg and creative LEGO builds to padel tennis,
            golf, and travel campaigns with Hilton — this is Lando off the grid.
          </p>
        </div>
      </section>

      {/* Personal Projects Grid */}
      <section className="data-table-section" style={{ paddingBottom: 0 }}>
        <div className="container">
          <div className="eyebrow" style={{ marginBottom: '0.85rem' }}>
            <span className="eyebrow-dot" />
            <span>Selected Works</span>
          </div>
          <h2 className="display-heading" style={{ fontSize: 'var(--text-h2)' }}>
            Personal Projects
          </h2>

          <div className="projects-grid">
            {OFF_TRACK_PROJECTS.map((project, idx) => (
              <motion.article
                key={project.id}
                className="project-card"
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ delay: idx * 0.08, duration: 0.6, ease: [0.65, 0.05, 0, 1] }}
              >
                <div className="project-card__media">
                  <img src={project.image} alt={project.title} loading="lazy" />
                  <span
                    style={{
                      position: 'absolute',
                      top: '1rem',
                      left: '1rem',
                      backgroundColor: 'var(--color-lime)',
                      color: 'var(--color-ink)',
                      padding: '0.35rem 0.7rem',
                      borderRadius: 'var(--radius-xs)',
                      fontSize: 'var(--text-micro)',
                      fontWeight: 700,
                      letterSpacing: '0.07em',
                      textTransform: 'uppercase'
                    }}
                  >
                    {project.category}
                  </span>
                </div>

                <div className="project-card__body">
                  <div
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'baseline',
                      gap: '1rem'
                    }}
                  >
                    <h3 className="display-heading" style={{ fontSize: 'clamp(1.75rem, 2.5vw, 2.35rem)' }}>
                      {project.title}
                    </h3>
                    <span style={{ fontSize: 'var(--text-micro)', color: 'var(--color-lime)', textTransform: 'uppercase', letterSpacing: '0.08em' }}>
                      {project.period}
                    </span>
                  </div>

                  <div style={{ fontSize: 'var(--text-ui)', color: 'var(--color-silver)', fontWeight: 500 }}>
                    {project.subtitle}
                  </div>
                  <p style={{ color: 'var(--color-sage)', lineHeight: 1.6 }}>
                    {project.description}
                  </p>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      <SocialsAndPartners />
    </div>
  );
};
