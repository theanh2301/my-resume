import { motion } from 'framer-motion';
import { GraduationCap, Target, Zap, Heart } from 'lucide-react';
import { personal, strengths } from '../data/portfolioData';
import { useIntersection } from '../hooks/useIntersection';

export default function About() {
  const [ref, visible] = useIntersection();

  return (
    <section id="about" className="py-24 relative" ref={ref}>
      <div className="max-w-6xl mx-auto px-6">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={visible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="mb-16"
        >
          <div style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: '0.8rem', color: 'var(--cyan)', letterSpacing: '0.15em', textTransform: 'uppercase', marginBottom: '12px' }}>
            01 / About Me
          </div>
          <h2 className="section-title gradient-text-cyan">Who I Am</h2>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-16 items-start">
          {/* Left: Bio */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={visible ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.2 }}
          >
            {personal.longBio.split('\n\n').map((para, i) => (
              <p key={i} style={{ color: 'var(--text-secondary)', lineHeight: 1.9, marginBottom: '20px', fontSize: '0.97rem' }}>
                {para}
              </p>
            ))}

            {/* Education card */}
            <div className="glass-card rounded-2xl p-5 mt-6" style={{ border: '1px solid var(--border)' }}>
              <div className="flex items-start gap-4">
                <div style={{
                  width: '44px', height: '44px', borderRadius: '12px',
                  background: 'var(--cyan-dim)', display: 'flex', alignItems: 'center',
                  justifyContent: 'center', flexShrink: 0,
                }}>
                  <GraduationCap size={22} style={{ color: 'var(--cyan)' }} />
                </div>
                <div>
                  <div style={{ fontWeight: 600, marginBottom: '4px', fontSize: '0.95rem' }}>
                    {personal.university}
                  </div>
                  <div style={{ color: 'var(--text-secondary)', fontSize: '0.85rem' }}>
                    {personal.major} · {personal.studyPeriod}
                  </div>
                  <div className="flex gap-4 mt-3">
                    <span style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: '0.75rem' }}>
                      GPA: <span style={{ color: 'var(--cyan)' }}>{personal.gpa}</span>
                    </span>
                    <span style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: '0.75rem' }}>
                      TOEIC: <span style={{ color: 'var(--cyan)' }}>{personal.toeic}</span>
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Goal */}
            <div className="glass-card rounded-2xl p-5 mt-4" style={{ border: '1px solid rgba(123,47,255,0.2)', background: 'rgba(123,47,255,0.05)' }}>
              <div className="flex items-start gap-3">
                <Target size={20} style={{ color: 'var(--violet)', flexShrink: 0, marginTop: '2px' }} />
                <div>
                  <div style={{ fontWeight: 600, marginBottom: '6px', fontSize: '0.9rem' }}>Career Goal</div>
                  <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem', lineHeight: 1.7 }}>
                    Senior Mobile Developer / Full-stack Engineer within 3–5 years, mastering complex software architectures and building high-performance applications that deliver real value.
                  </p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right: Strengths */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={visible ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.3 }}
          >
            <div style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: '0.8rem', color: 'var(--text-secondary)', marginBottom: '20px' }}>
              // what I bring to the table
            </div>
            <div className="grid grid-cols-1 gap-4">
              {strengths.map((s, i) => (
                <motion.div
                  key={s.title}
                  initial={{ opacity: 0, y: 20 }}
                  animate={visible ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: 0.4 + i * 0.1 }}
                  className="glass-card card-lift rounded-2xl p-5 flex items-start gap-4"
                >
                  <span style={{ fontSize: '1.8rem', lineHeight: 1 }}>{s.icon}</span>
                  <div>
                    <div style={{ fontWeight: 600, marginBottom: '4px', fontSize: '0.95rem' }}>{s.title}</div>
                    <div style={{ color: 'var(--text-secondary)', fontSize: '0.85rem', lineHeight: 1.6 }}>{s.desc}</div>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Fun fact */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={visible ? { opacity: 1 } : {}}
              transition={{ delay: 0.8 }}
              className="mt-6 p-4 rounded-2xl"
              style={{ background: 'rgba(255,107,53,0.07)', border: '1px solid rgba(255,107,53,0.2)' }}
            >
              <div className="flex items-center gap-2 mb-2">
                <Heart size={16} style={{ color: 'var(--orange)' }} />
                <span style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: '0.75rem', color: 'var(--orange)', letterSpacing: '0.08em' }}>
                  FUN FACTS
                </span>
              </div>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem', lineHeight: 1.7 }}>
                I'm the kind of developer who googles a "quick fix" and ends up refactoring the entire codebase.
                Coffee-powered, Git-committed, always building. 🚀
              </p>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
