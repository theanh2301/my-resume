import { motion } from 'framer-motion';
import { skillCategories } from '../data/portfolioData';
import { useIntersection } from '../hooks/useIntersection';

function SkillBar({ name, level, color, visible }) {
  return (
    <div className="mb-4">
      <div className="flex justify-between items-center mb-2">
        <span style={{ fontSize: '0.88rem', fontWeight: 500, color: 'var(--text-primary)', fontFamily: 'DM Sans, sans-serif' }}>
          {name}
        </span>
        <span style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: '0.72rem', color: 'var(--text-secondary)' }}>
          {level}%
        </span>
      </div>
      <div style={{
        height: '6px', background: 'rgba(255,255,255,0.05)',
        borderRadius: '999px', overflow: 'hidden',
        border: '1px solid rgba(255,255,255,0.05)',
      }}>
        <div
          style={{
            height: '100%', borderRadius: '999px',
            background: `linear-gradient(90deg, ${color}, ${color === '#00d4ff' ? '#7b2fff' : color === '#7b2fff' ? '#00d4ff' : '#ff9500'})`,
            width: visible ? `${level}%` : '0%',
            transition: 'width 1.4s cubic-bezier(0.16, 1, 0.3, 1)',
            boxShadow: `0 0 10px ${color}66`,
          }}
        />
      </div>
    </div>
  );
}

export default function Skills() {
  const [ref, visible] = useIntersection();

  return (
    <section id="skills" className="py-24 relative" ref={ref}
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
            02 / Skills
          </div>
          <h2 className="section-title gradient-text-cyan">Tech Stack</h2>
          <p style={{ color: 'var(--text-secondary)', marginTop: '12px', maxWidth: '520px', fontSize: '0.97rem' }}>
            Technologies I work with daily and continue to sharpen.
          </p>
        </motion.div>

        {/* Skills grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {skillCategories.map((cat, ci) => (
            <motion.div
              key={cat.category}
              initial={{ opacity: 0, y: 30 }}
              animate={visible ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: ci * 0.1 }}
              className="glass-card card-lift rounded-2xl p-6"
            >
              {/* Category header */}
              <div className="flex items-center gap-3 mb-5">
                <div style={{
                  width: '40px', height: '40px', borderRadius: '10px',
                  background: `${cat.color}20`,
                  border: `1px solid ${cat.color}40`,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontSize: '1.2rem',
                }}>
                  {cat.icon}
                </div>
                <div>
                  <div style={{ fontWeight: 700, fontSize: '0.95rem', fontFamily: 'DM Sans, sans-serif' }}>
                    {cat.category}
                  </div>
                </div>
              </div>

              {/* Skill bars */}
              <div>
                {cat.skills.map(skill => (
                  <SkillBar
                    key={skill.name}
                    name={skill.name}
                    level={skill.level}
                    color={cat.color}
                    visible={visible}
                  />
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom tag cloud */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={visible ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.8 }}
          className="mt-12 text-center"
        >
          <div style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: '0.75rem', color: 'var(--text-secondary)', marginBottom: '16px', letterSpacing: '0.08em' }}>
            // also familiar with
          </div>
          <div className="flex flex-wrap justify-center gap-2">
            {['C#', 'C++', 'Docker', 'Firebase', 'Agile/Scrum', 'Android Studio', 'PyCharm', 'VS Code', 'Figma'].map(t => (
              <span key={t} className="tech-tag" style={{ opacity: 0.7 }}>{t}</span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
