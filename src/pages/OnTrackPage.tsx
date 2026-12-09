import React from 'react';
import { motion } from 'framer-motion';
import { ContourBackground } from '../components/ContourBackground';
import { HelmetsGallery } from '../components/HelmetsGallery';
import {
  CAREER_KPIS,
  F1_SEASONS,
  JUNIOR_TITLES,
  RESULT_HIGHLIGHTS
} from '../data/siteData';

export const OnTrackPage: React.FC = () => {
  return (
    <div>
      {/* Dark Immersive Subpage Hero */}
      <section className="subpage-hero" data-header-theme="dark">
        <ContourBackground strokeColor="#D2FF00" opacity={0.12} />

        <div className="container" style={{ position: 'relative', zIndex: 2 }}>
          <div className="eyebrow" style={{ color: 'var(--color-lime)', marginBottom: '1.1rem' }}>
            <span className="eyebrow-dot" />
            <span>On-Track // Live F1 Results & Career Telemetry</span>
          </div>

          <motion.h1
            className="display-heading"
            style={{ fontSize: 'var(--text-hero)', maxWidth: '13ch' }}
            initial={{ opacity: 0, y: 32 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, ease: [0.65, 0.05, 0, 1] }}
          >
            Challenging the limits,{' '}
            <span style={{ color: 'var(--color-lime)' }}>winning races.</span>
          </motion.h1>

          <p style={{ maxWidth: '48ch', color: 'var(--color-sage)', marginTop: '1.5rem', fontSize: 'var(--text-lead)' }}>
            Since his Formula 1 debut with McLaren in 2019, Lando Norris has been all in —
            pushing limits, chasing wins, and bringing the fight to every race weekend.
          </p>
        </div>
      </section>

      {/* Career KPI Band */}
      <section className="stats-band" data-header-theme="dark" aria-label="Career Statistics">
        <div className="container">
          <div className="kpi-grid">
            {CAREER_KPIS.map((kpi, idx) => (
              <motion.div
                key={kpi.label}
                className="kpi-card"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.06, duration: 0.5, ease: [0.65, 0.05, 0, 1] }}
              >
                <div className="kpi-card__num">{kpi.value}</div>
                <div className="kpi-card__label">{kpi.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* F1 Result Highlights & Seasons */}
      <section className="data-table-section">
        <div className="container">
          <div className="eyebrow" style={{ marginBottom: '0.85rem' }}>
            <span className="eyebrow-dot" />
            <span>Formula 1 Career</span>
          </div>
          <h2 className="display-heading" style={{ fontSize: 'var(--text-h2)' }}>
            F1 Result Highlights
          </h2>

          <div style={{ overflowX: 'auto' }}>
            <table className="telemetry-table">
              <thead>
                <tr>
                  <th>Series</th>
                  <th>Grand Prix</th>
                  <th>Date</th>
                  <th>Result</th>
                  <th>Race Time</th>
                </tr>
              </thead>
              <tbody>
                {RESULT_HIGHLIGHTS.map((row) => (
                  <tr key={`${row.gp}-${row.date}`}>
                    <td style={{ fontWeight: 600 }}>{row.series}</td>
                    <td style={{ fontWeight: 500 }}>{row.gp}</td>
                    <td style={{ color: 'var(--color-slate)' }}>{row.date}</td>
                    <td>
                      <span className="pos-badge">{row.position}</span>
                    </td>
                    <td style={{ fontVariantNumeric: 'tabular-nums' }}>{row.time}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* F1 Seasons */}
          <div style={{ marginTop: '5rem' }}>
            <div className="eyebrow" style={{ marginBottom: '0.85rem' }}>
              <span className="eyebrow-dot" />
              <span>Championship Progression</span>
            </div>
            <h2 className="display-heading" style={{ fontSize: 'var(--text-h2)' }}>
              F1 Seasons (2019 — 2026)
            </h2>

            <div style={{ overflowX: 'auto' }}>
              <table className="telemetry-table">
                <thead>
                  <tr>
                    <th>Season</th>
                    <th>Constructor</th>
                    <th>Championship Finish</th>
                    <th>Podiums</th>
                    <th>Wins</th>
                  </tr>
                </thead>
                <tbody>
                  {F1_SEASONS.map((season) => (
                    <tr key={season.year}>
                      <td style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '1.35rem' }}>
                        {season.year}
                      </td>
                      <td>{season.team}</td>
                      <td style={{ fontWeight: 600 }}>{season.finish}</td>
                      <td>{season.podiums}</td>
                      <td>{season.wins}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Pre-F1 Career 2007–2019 */}
          <div style={{ marginTop: '5rem' }}>
            <div className="eyebrow" style={{ marginBottom: '0.85rem' }}>
              <span className="eyebrow-dot" />
              <span>Junior Formulae & Karting</span>
            </div>
            <h2 className="display-heading" style={{ fontSize: 'var(--text-h2)' }}>
              Pre-F1 Career (2007 — 2019)
            </h2>

            <div style={{ overflowX: 'auto' }}>
              <table className="telemetry-table">
                <thead>
                  <tr>
                    <th>Year</th>
                    <th>Championship</th>
                    <th>Classification</th>
                  </tr>
                </thead>
                <tbody>
                  {JUNIOR_TITLES.map((item) => (
                    <tr key={`${item.year}-${item.title}`}>
                      <td style={{ fontWeight: 700 }}>{item.year}</td>
                      <td>{item.title}</td>
                      <td>
                        <span className="pos-badge">{item.result}</span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      <HelmetsGallery />
    </div>
  );
};
