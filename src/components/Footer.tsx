import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, X } from 'lucide-react';
import { ContourBackground } from './ContourBackground';
import { KineticText } from './KineticText';
import { PARTNERS, RouteId } from '../data/siteData';

interface FooterProps {
  onNavigate: (route: RouteId, hash?: string) => void;
}

/**
 * Recreates the iconic contained dark rounded panel (1.5rem radius) framed in
 * vivid lime #D2FF00 with three-zone navigation and "Always bringing the fight".
 */
export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  const [enquiryOpen, setEnquiryOpen] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    window.setTimeout(() => {
      setSubmitted(false);
      setEnquiryOpen(false);
    }, 1400);
  };

  return (
    <footer className="site-footer">
      <div className="footer-panel">
        <ContourBackground strokeColor="#D2FF00" opacity={0.1} interactive={false} />

        <div className="footer-panel__hero">
          <div>
            <div className="eyebrow" style={{ color: 'var(--color-lime)', marginBottom: '1rem' }}>
              <span className="eyebrow-dot" />
              <span>LN // McLaren Formula 1</span>
            </div>
            <h2 className="display-heading footer-panel__headline">
              Always bringing <span>the fight</span>
            </h2>
          </div>

          <button
            type="button"
            className="btn-lime kinetic-trigger"
            onClick={() => setEnquiryOpen(true)}
            data-cursor="CONTACT"
          >
            <KineticText text="Business Enquiries" />
            <ArrowUpRight size={16} />
          </button>
        </div>

        {/* Three-Zone Footer Architecture */}
        <div className="footer-panel__zones">
          {/* Zone 1: Left-Aligned Pages */}
          <div>
            <h3 className="footer-col__title">Pages</h3>
            <ul className="footer-links">
              <li>
                <button
                  type="button"
                  className="footer-link kinetic-trigger"
                  onClick={() => onNavigate('home')}
                >
                  <KineticText text="Home" hoverColor="#D2FF00" />
                </button>
              </li>
              <li>
                <button
                  type="button"
                  className="footer-link kinetic-trigger"
                  onClick={() => onNavigate('on-track')}
                >
                  <KineticText text="On Track" hoverColor="#D2FF00" />
                </button>
              </li>
              <li>
                <button
                  type="button"
                  className="footer-link kinetic-trigger"
                  onClick={() => onNavigate('off-track')}
                >
                  <KineticText text="Off Track" hoverColor="#D2FF00" />
                </button>
              </li>
              <li>
                <button
                  type="button"
                  className="footer-link kinetic-trigger"
                  onClick={() => onNavigate('home', 'helmets')}
                >
                  <KineticText text="Helmets" hoverColor="#D2FF00" />
                </button>
              </li>
              <li>
                <a
                  href="https://landonorris.store"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="footer-link kinetic-trigger"
                >
                  <KineticText text="Lando Store ↗" hoverColor="#D2FF00" />
                </a>
              </li>
            </ul>
          </div>

          {/* Zone 2: Center Partners */}
          <div className="footer-col--center">
            <h3 className="footer-col__title">Partners</h3>
            <div
              style={{
                display: 'flex',
                flexWrap: 'wrap',
                justifyContent: 'center',
                gap: '0.55rem'
              }}
            >
              {PARTNERS.map((p) => (
                <span
                  key={p.name}
                  style={{
                    padding: '0.4rem 0.78rem',
                    borderRadius: 'var(--radius-xs)',
                    border: '1px solid var(--color-border-dark)',
                    fontSize: 'var(--text-micro)',
                    textTransform: 'uppercase',
                    letterSpacing: '0.07em',
                    color: 'var(--color-silver)'
                  }}
                >
                  {p.name}
                </span>
              ))}
            </div>
          </div>

          {/* Zone 3: Right-Aligned Socials */}
          <div className="footer-col--right">
            <h3 className="footer-col__title">Follow On</h3>
            <ul className="footer-links" style={{ alignItems: 'inherit' }}>
              {[
                { label: 'Instagram', href: 'https://instagram.com/landonorris' },
                { label: 'YouTube', href: 'https://youtube.com/@LandoNorris' },
                { label: 'TikTok', href: 'https://tiktok.com/@landonorris' },
                { label: 'X / Twitter', href: 'https://x.com/LandoNorris' },
                { label: 'Twitch', href: 'https://twitch.tv/landonorris' }
              ].map((social) => (
                <li key={social.label}>
                  <a
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="footer-link kinetic-trigger"
                  >
                    <KineticText text={social.label} hoverColor="#D2FF00" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="footer-panel__bottom">
          <span>© {new Date().getFullYear()} Lando Norris — Independent High-Fidelity Tribute Build</span>
          <span>Privacy • Terms • Powered by React + GSAP + Lenis</span>
        </div>
      </div>

      {/* Business Enquiries Modal */}
      <AnimatePresence>
        {enquiryOpen && (
          <motion.div
            className="modal-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setEnquiryOpen(false)}
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label="Business Enquiries"
              initial={{ y: 24, opacity: 0, scale: 0.96 }}
              animate={{ y: 0, opacity: 1, scale: 1 }}
              exit={{ y: 16, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              style={{
                width: '100%',
                maxWidth: 520,
                backgroundColor: 'var(--color-graphite)',
                color: 'var(--color-warm-mist)',
                border: '1px solid var(--color-lime)',
                borderRadius: 'var(--radius-xl)',
                padding: '2.25rem'
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.25rem' }}>
                <span className="eyebrow" style={{ color: 'var(--color-lime)' }}>
                  <span className="eyebrow-dot" />
                  Partnerships & Press
                </span>
                <button
                  type="button"
                  onClick={() => setEnquiryOpen(false)}
                  aria-label="Close modal"
                  style={{ color: 'var(--color-warm-mist)' }}
                >
                  <X size={20} />
                </button>
              </div>

              <h3 className="display-heading" style={{ fontSize: '2.35rem', marginBottom: '1.25rem' }}>
                Business Enquiries
              </h3>

              {submitted ? (
                <div
                  style={{
                    padding: '1.5rem',
                    borderRadius: 'var(--radius-md)',
                    backgroundColor: 'var(--color-lime)',
                    color: 'var(--color-ink)',
                    fontWeight: 600
                  }}
                >
                  Enquiry logged. Management team will respond shortly.
                </div>
              ) : (
                <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                  <input
                    required
                    type="text"
                    placeholder="YOUR NAME / ORGANIZATION"
                    style={{
                      width: '100%',
                      padding: '0.9rem 1rem',
                      borderRadius: 'var(--radius-xs)',
                      border: '1px solid var(--color-border-dark)',
                      backgroundColor: 'var(--color-graphite-deep)',
                      color: 'var(--color-warm-mist)',
                      fontFamily: 'inherit'
                    }}
                  />
                  <input
                    required
                    type="email"
                    placeholder="WORK EMAIL"
                    style={{
                      width: '100%',
                      padding: '0.9rem 1rem',
                      borderRadius: 'var(--radius-xs)',
                      border: '1px solid var(--color-border-dark)',
                      backgroundColor: 'var(--color-graphite-deep)',
                      color: 'var(--color-warm-mist)',
                      fontFamily: 'inherit'
                    }}
                  />
                  <textarea
                    required
                    rows={4}
                    placeholder="PROJECT OR PARTNERSHIP BRIEF"
                    style={{
                      width: '100%',
                      padding: '0.9rem 1rem',
                      borderRadius: 'var(--radius-xs)',
                      border: '1px solid var(--color-border-dark)',
                      backgroundColor: 'var(--color-graphite-deep)',
                      color: 'var(--color-warm-mist)',
                      fontFamily: 'inherit',
                      resize: 'vertical'
                    }}
                  />
                  <button type="submit" className="btn-lime">
                    Send Enquiry
                  </button>
                </form>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </footer>
  );
};
