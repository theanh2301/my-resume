import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function LoadingScreen() {
  const [visible, setVisible] = useState(true);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress(p => {
        if (p >= 100) {
          clearInterval(interval);
          setTimeout(() => setVisible(false), 400);
          return 100;
        }
        return p + Math.random() * 15 + 5;
      });
    }, 80);
    return () => clearInterval(interval);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5 }}
          style={{
            position: 'fixed', inset: 0,
            background: 'var(--bg-primary)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            zIndex: 9999, flexDirection: 'column', gap: '24px',
          }}
        >
          {/* Logo */}
          <div style={{ textAlign: 'center' }}>
            <div style={{
              fontFamily: 'Bebas Neue, cursive', fontSize: '3rem',
              letterSpacing: '0.1em', lineHeight: 1,
              background: 'linear-gradient(135deg, var(--cyan), var(--violet))',
              WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text',
            }}>
              MAI THẾ ANH
            </div>
            <div style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: '0.75rem', color: 'var(--text-secondary)', letterSpacing: '0.2em', marginTop: '8px' }}>
              INITIALIZING PORTFOLIO...
            </div>
          </div>

          {/* Progress bar */}
          <div style={{ width: '200px', height: '2px', background: 'rgba(255,255,255,0.08)', borderRadius: '999px', overflow: 'hidden' }}>
            <div style={{
              height: '100%', width: `${Math.min(progress, 100)}%`,
              background: 'linear-gradient(90deg, var(--cyan), var(--violet))',
              borderRadius: '999px', transition: 'width 0.1s ease',
              boxShadow: '0 0 10px var(--cyan)',
            }} />
          </div>

          {/* Progress text */}
          <div style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: '0.7rem', color: 'var(--text-secondary)' }}>
            {Math.min(Math.round(progress), 100)}%
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
