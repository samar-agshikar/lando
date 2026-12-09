import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface PreloaderProps {
  onComplete: () => void;
}

/**
 * Recreates the vivid lime #D2FF00 "LOAD NORRIS" preloader sequence with
 * telemetry progress counter and click-to-dismiss pill interaction.
 */
export const Preloader: React.FC<PreloaderProps> = ({ onComplete }) => {
  const [progress, setProgress] = useState(0);
  const [dismissed, setDismissed] = useState(false);

  useEffect(() => {
    const interval = window.setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          window.clearInterval(interval);
          return 100;
        }
        const jump = Math.floor(Math.random() * 14) + 7;
        return Math.min(100, prev + jump);
      });
    }, 85);

    return () => window.clearInterval(interval);
  }, []);

  useEffect(() => {
    if (progress === 100 && !dismissed) {
      const timer = window.setTimeout(() => {
        setDismissed(true);
        window.setTimeout(onComplete, 720);
      }, 380);
      return () => window.clearTimeout(timer);
    }
  }, [progress, dismissed, onComplete]);

  const handleInstantDismiss = () => {
    if (dismissed) return;
    setProgress(100);
    setDismissed(true);
    window.setTimeout(onComplete, 650);
  };

  return (
    <AnimatePresence>
      {!dismissed && (
        <motion.div
          className="preloader"
          initial={{ clipPath: 'inset(0% 0% 0% 0%)' }}
          exit={{
            clipPath: 'inset(0% 0% 100% 0%)',
            transition: { duration: 0.75, ease: [0.65, 0.05, 0, 1] }
          }}
        >
          <div className="preloader__top">
            <span>LN // MCLAREN F1</span>
            <span>EST. 2019 — BRISTOL, UK</span>
          </div>

          <div className="preloader__center">
            <motion.button
              type="button"
              className="preloader__pill"
              onClick={handleInstantDismiss}
              initial={{ scale: 0.92, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.55, ease: [0.65, 0.05, 0, 1] }}
              data-cursor="ENTER"
            >
              <span>LOAD NORRIS</span>
              <span
                style={{
                  fontFamily: 'var(--font-sans)',
                  fontSize: '0.85rem',
                  fontWeight: 700,
                  letterSpacing: '0.08em'
                }}
              >
                {String(progress).padStart(3, '0')}%
              </span>
            </motion.button>

            <div className="preloader__bar-track">
              <div
                className="preloader__bar-fill"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>

          <div className="preloader__bottom">
            <span>CLICK PILL TO ENTER IMMEDIATELY</span>
            <span>ALWAYS BRINGING THE FIGHT</span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
