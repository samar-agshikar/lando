import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { KineticText } from './KineticText';
import { RouteId } from '../data/siteData';

interface NavbarProps {
  currentRoute: RouteId;
  onNavigate: (route: RouteId, hash?: string) => void;
  isDarkHeader: boolean;
}

const NAV_ITEMS: {
  id: string;
  label: string;
  route: RouteId;
  hash?: string;
  preview: string;
  caption: string;
}[] = [
  {
    id: '01',
    label: 'Home',
    route: 'home',
    preview:
      'https://images.unsplash.com/photo-1541447271487-09612b3f49f7?auto=format&fit=crop&w=900&q=80',
    caption: 'McLaren F1 Driver Hub'
  },
  {
    id: '02',
    label: 'On Track',
    route: 'on-track',
    preview:
      'https://images.unsplash.com/photo-1568605117036-5fe5e7bab0b7?auto=format&fit=crop&w=900&q=80',
    caption: 'Live Telemetry, Wins & Career Stats'
  },
  {
    id: '03',
    label: 'Off Track',
    route: 'off-track',
    preview:
      'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=900&q=80',
    caption: 'Lifestyle, Photography & Personal Projects'
  },
  {
    id: '04',
    label: 'Helmets',
    route: 'home',
    hash: 'helmets',
    preview:
      'https://images.unsplash.com/photo-1532906619279-a4b7267faa66?auto=format&fit=crop&w=900&q=80',
    caption: 'Hall of Fame — 2019 to 2025'
  }
];

export const Navbar: React.FC<NavbarProps> = ({
  currentRoute,
  onNavigate,
  isDarkHeader
}) => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [hoveredIdx, setHoveredIdx] = useState(0);

  useEffect(() => {
    document.body.classList.toggle('no-scroll', menuOpen);
    return () => document.body.classList.remove('no-scroll');
  }, [menuOpen]);

  const handleNavClick = (route: RouteId, hash?: string) => {
    setMenuOpen(false);
    onNavigate(route, hash);
  };

  return (
    <>
      <header className={`site-header ${isDarkHeader && !menuOpen ? 'site-header--dark' : ''}`}>
        <div className="site-header__brand">
          <button
            type="button"
            className="brand-mark kinetic-trigger"
            onClick={() => handleNavClick('home')}
            aria-label="Lando Norris Home"
          >
            {/* Geometric LN4 Monogram SVG */}
            <svg width="26" height="20" viewBox="0 0 36 26" fill="none" aria-hidden="true">
              <path
                d="M2 22L8.5 4H14.5L9.8 17.5H17.2L15.6 22H2Z"
                fill="currentColor"
              />
              <path
                d="M19 22L24.2 4H30.2L27.5 13.4L34 4H36L28.5 22H23.2L25.6 13.6L19 22Z"
                fill="#D2FF00"
              />
            </svg>
            <span className="brand-mark__text">
              <KineticText text="LANDO NORRIS" />
            </span>
          </button>
        </div>

        <div className="site-header__actions">
          <a
            href="https://landonorris.store"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-lime header-store-btn kinetic-trigger"
            data-cursor="SHOP"
          >
            <KineticText text="STORE" />
            <ArrowUpRight size={15} strokeWidth={2.2} />
          </a>

          <button
            type="button"
            className="menu-toggle kinetic-trigger"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-label={menuOpen ? 'Close menu' : 'Open navigation menu'}
          >
            <KineticText text={menuOpen ? 'CLOSE' : 'MENU'} />
            <span className="menu-toggle__bars" aria-hidden="true">
              <span
                style={{
                  transform: menuOpen ? 'translateY(2.75px) rotate(45deg)' : 'none'
                }}
              />
              <span
                style={{
                  transform: menuOpen ? 'translateY(-2.75px) rotate(-45deg)' : 'none'
                }}
              />
            </span>
          </button>
        </div>
      </header>

      <AnimatePresence>
        {menuOpen && (
          <motion.nav
            className="nav-drawer"
            aria-label="Primary Navigation"
            initial={{ clipPath: 'inset(0% 0% 100% 0%)' }}
            animate={{
              clipPath: 'inset(0% 0% 0% 0%)',
              transition: { duration: 0.65, ease: [0.65, 0.05, 0, 1] }
            }}
            exit={{
              clipPath: 'inset(0% 0% 100% 0%)',
              transition: { duration: 0.52, ease: [0.65, 0.05, 0, 1] }
            }}
          >
            <div className="nav-drawer__links">
              {NAV_ITEMS.map((item, idx) => {
                const active = item.route === currentRoute && !item.hash;
                return (
                  <motion.button
                    key={item.id}
                    type="button"
                    className={`nav-drawer__item kinetic-trigger ${
                      active ? 'nav-drawer__item--active' : ''
                    }`}
                    onMouseEnter={() => setHoveredIdx(idx)}
                    onFocus={() => setHoveredIdx(idx)}
                    onClick={() => handleNavClick(item.route, item.hash)}
                    initial={{ y: 40, opacity: 0 }}
                    animate={{
                      y: 0,
                      opacity: 1,
                      transition: {
                        delay: 0.12 + idx * 0.06,
                        duration: 0.55,
                        ease: [0.65, 0.05, 0, 1]
                      }
                    }}
                  >
                    <span className="nav-drawer__index">{item.id}</span>
                    <span className="nav-drawer__label">
                      <KineticText text={item.label} hoverColor="#D2FF00" />
                    </span>
                  </motion.button>
                );
              })}

              <motion.a
                href="https://landonorris.store"
                target="_blank"
                rel="noopener noreferrer"
                className="nav-drawer__item kinetic-trigger"
                initial={{ y: 40, opacity: 0 }}
                animate={{
                  y: 0,
                  opacity: 1,
                  transition: {
                    delay: 0.36,
                    duration: 0.55,
                    ease: [0.65, 0.05, 0, 1]
                  }
                }}
              >
                <span className="nav-drawer__index">05</span>
                <span className="nav-drawer__label">
                  <KineticText text="Store" hoverColor="#D2FF00" />
                </span>
                <ArrowUpRight size={32} color="#D2FF00" />
              </motion.a>
            </div>

            <div className="nav-drawer__side">
              <div className="nav-drawer__preview">
                <img
                  src={NAV_ITEMS[hoveredIdx].preview}
                  alt={NAV_ITEMS[hoveredIdx].caption}
                />
                <div className="nav-drawer__preview-caption">
                  <span>{NAV_ITEMS[hoveredIdx].label}</span>
                  <span style={{ color: 'var(--color-lime)' }}>
                    {NAV_ITEMS[hoveredIdx].caption}
                  </span>
                </div>
              </div>

              <div className="nav-drawer__meta">
                <div>
                  <div style={{ color: 'var(--color-lime)', marginBottom: '0.35rem' }}>
                    McLaren Formula 1
                  </div>
                  <div>Since 2019 • World Champion Hub</div>
                </div>
                <div style={{ textAlign: 'right' }}>
                  <div style={{ color: 'var(--color-lime)', marginBottom: '0.35rem' }}>
                    Social Channels
                  </div>
                  <div>IG / YT / TIKTOK / X</div>
                </div>
              </div>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </>
  );
};
