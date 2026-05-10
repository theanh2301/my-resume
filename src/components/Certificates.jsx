import { motion } from 'framer-motion';
import { Award, ExternalLink } from 'lucide-react';
import { certificates } from '../data/portfolioData';
import { useIntersection } from '../hooks/useIntersection';

export default function Certificates() {
  const [ref, visible] = useIntersection();

  return (
    <section id="certificates" className="py-24 relative" ref={ref}
      style={{ background: 'linear-gradient(180deg, transparent 0%, rgba(0,212,255,0.02) 50%, transparent 100%)' }}>
      <div className="max-w-6xl mx-auto px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={visible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="mb-16"
        >
          <div style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: '0.8rem', color: 'var(--cyan)', letterSpacing: '0.15em', textTransform: 'uppercase', marginBottom: '12px' }}>
            05 / Achievements
          </div>
          <h2 className="section-title gradient-text-cyan">Certifications</h2>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-5">
          {certificates.map((cert, i) => (
            <motion.div
              key={cert.title}
              initial={{ opacity: 0, y: 30 }}
              animate={visible ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: i * 0.12 }}
              className="achievement-badge flex items-start gap-4"
            >
              <div style={{
                width: '52px', height: '52px', borderRadius: '14px', flexShrink: 0,
                background: `${cert.color}15`, border: `1px solid ${cert.color}30`,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: '1.6rem',
              }}>
                {cert.icon}
              </div>
              <div className="flex-1">
                <div className="flex items-start justify-between">
                  <div>
                    <div style={{ fontWeight: 700, fontSize: '1rem', marginBottom: '2px' }}>{cert.title}</div>
                    <div style={{ color: 'var(--text-secondary)', fontSize: '0.8rem', fontFamily: 'JetBrains Mono, monospace' }}>
                      {cert.issuer}
                    </div>
                  </div>
                  <span style={{
                    fontFamily: 'JetBrains Mono, monospace', fontSize: '0.72rem',
                    color: cert.color, background: `${cert.color}15`,
                    border: `1px solid ${cert.color}30`, borderRadius: '4px',
                    padding: '3px 8px', flexShrink: 0,
                  }}>
                    {cert.year}
                  </span>
                </div>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.82rem', lineHeight: 1.6, marginTop: '8px' }}>
                  {cert.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Stats row */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={visible ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.7 }}
          className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-4"
        >
          {[
            { value: '3.18', label: 'GPA', sub: 'out of 4.0' },
            { value: '685', label: 'TOEIC', sub: 'IIG Vietnam' },
            { value: '4+', label: 'Projects', sub: 'completed' },
            { value: '2026', label: 'Graduating', sub: 'EAUT' },
          ].map(s => (
            <div
              key={s.label}
              className="glass-card text-center py-5 rounded-2xl"
              style={{ border: '1px solid var(--border)' }}
            >
              <div style={{
                fontFamily: 'Bebas Neue, cursive', fontSize: '2rem',
                background: 'linear-gradient(135deg, var(--cyan), var(--violet))',
                WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text',
                lineHeight: 1,
              }}>{s.value}</div>
              <div style={{ fontWeight: 600, fontSize: '0.85rem', marginTop: '4px' }}>{s.label}</div>
              <div style={{ color: 'var(--text-secondary)', fontSize: '0.72rem', fontFamily: 'JetBrains Mono, monospace' }}>{s.sub}</div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
