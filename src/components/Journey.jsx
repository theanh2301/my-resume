import { motion } from 'framer-motion';
import { timeline } from '../data/portfolioData';
import { useIntersection } from '../hooks/useIntersection';

export default function Journey() {
  const [ref, visible] = useIntersection();

  return (
    <section id="journey" className="py-24 relative" ref={ref}>
      <div className="max-w-4xl mx-auto px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={visible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="mb-16"
        >
          <div style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: '0.8rem', color: 'var(--cyan)', letterSpacing: '0.15em', textTransform: 'uppercase', marginBottom: '12px' }}>
            04 / Journey
          </div>
          <h2 className="section-title gradient-text-cyan">My Timeline</h2>
          <p style={{ color: 'var(--text-secondary)', marginTop: '12px', fontSize: '0.97rem' }}>
            The path that brought me here — every project, challenge, and milestone.
          </p>
        </motion.div>

        {/* Timeline */}
        <div className="relative">
          {/* Vertical line */}
          <div style={{
            position: 'absolute', left: '19px', top: '8px', bottom: '8px', width: '2px',
            background: 'linear-gradient(to bottom, var(--cyan), var(--violet), transparent)',
            borderRadius: '999px',
          }} />

          <div className="space-y-8">
            {timeline.map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -40 }}
                animate={visible ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.6, delay: i * 0.12 }}
                className="flex gap-8"
              >
                {/* Dot */}
                <div className="relative flex-shrink-0" style={{ width: '40px', paddingTop: '4px' }}>
                  <div style={{
                    width: '16px', height: '16px', borderRadius: '50%',
                    background: item.current
                      ? `linear-gradient(135deg, var(--cyan), var(--violet))`
                      : item.color,
                    border: '3px solid var(--bg-primary)',
                    boxShadow: `0 0 15px ${item.color}`,
                    position: 'relative', zIndex: 1,
                    animation: item.current ? 'pulse-glow 2s ease-in-out infinite' : 'none',
                  }} />
                </div>

                {/* Content */}
                <div
                  className="glass-card card-lift rounded-2xl p-5 flex-1 mb-2"
                  style={{
                    border: item.current ? `1px solid ${item.color}40` : '1px solid var(--border)',
                    background: item.current ? `${item.color}08` : 'var(--bg-card)',
                  }}
                >
                  <div className="flex items-start justify-between flex-wrap gap-2 mb-2">
                    <div className="flex items-center gap-2">
                      <span style={{ fontSize: '1.3rem' }}>{item.icon}</span>
                      <div>
                        <div style={{ fontWeight: 700, fontSize: '1rem' }}>{item.title}</div>
                        <div style={{ color: 'var(--text-secondary)', fontSize: '0.82rem' }}>{item.company}</div>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <span style={{
                        fontFamily: 'JetBrains Mono, monospace', fontSize: '0.72rem',
                        color: item.color, background: `${item.color}18`,
                        border: `1px solid ${item.color}40`, borderRadius: '4px',
                        padding: '3px 10px',
                      }}>
                        {item.year}
                      </span>
                      {item.current && (
                        <span style={{
                          fontFamily: 'JetBrains Mono, monospace', fontSize: '0.68rem',
                          color: '#22c55e', background: 'rgba(34,197,94,0.1)',
                          border: '1px solid rgba(34,197,94,0.3)', borderRadius: '4px',
                          padding: '3px 8px',
                        }}>
                          NOW
                        </span>
                      )}
                    </div>
                  </div>
                  <p style={{ color: 'var(--text-secondary)', fontSize: '0.875rem', lineHeight: 1.7, marginTop: '8px' }}>
                    {item.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
