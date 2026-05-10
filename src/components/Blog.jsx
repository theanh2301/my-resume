import { motion } from 'framer-motion';
import { Clock, Tag, ArrowRight } from 'lucide-react';
import { blogPosts } from '../data/portfolioData';
import { useIntersection } from '../hooks/useIntersection';

const categoryColors = {
  'Learning Journey': '#00d4ff',
  'Mobile Dev': '#7b2fff',
  'AI/ML': '#ff6b35',
};

export default function Blog() {
  const [ref, visible] = useIntersection();

  return (
    <section id="blog" className="py-24 relative" ref={ref}
      style={{ background: 'linear-gradient(180deg, transparent 0%, rgba(123,47,255,0.02) 50%, transparent 100%)' }}>
      <div className="max-w-6xl mx-auto px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={visible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="mb-16 flex items-end justify-between flex-wrap gap-4"
        >
          <div>
            <div style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: '0.8rem', color: 'var(--cyan)', letterSpacing: '0.15em', textTransform: 'uppercase', marginBottom: '12px' }}>
              06 / Blog
            </div>
            <h2 className="section-title gradient-text-cyan">Thoughts & Learnings</h2>
            <p style={{ color: 'var(--text-secondary)', marginTop: '12px', fontSize: '0.97rem' }}>
              Articles on development, mobile, and the journey of learning.
            </p>
          </div>
          <div style={{
            fontFamily: 'JetBrains Mono, monospace', fontSize: '0.75rem',
            color: 'var(--text-secondary)', background: 'rgba(255,107,53,0.1)',
            border: '1px solid rgba(255,107,53,0.3)', borderRadius: '6px',
            padding: '8px 16px', color: 'var(--orange)',
          }}>
            📝 Content coming soon...
          </div>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-5">
          {blogPosts.map((post, i) => (
            <motion.div
              key={post.id}
              initial={{ opacity: 0, y: 30 }}
              animate={visible ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className="glass-card card-lift rounded-2xl overflow-hidden flex flex-col"
            >
              {/* Category bar */}
              <div style={{
                height: '4px',
                background: `linear-gradient(90deg, ${categoryColors[post.category] || 'var(--cyan)'}, transparent)`,
              }} />

              <div className="p-5 flex flex-col flex-1">
                {/* Category & read time */}
                <div className="flex items-center justify-between mb-3">
                  <span style={{
                    fontFamily: 'JetBrains Mono, monospace', fontSize: '0.68rem',
                    color: categoryColors[post.category] || 'var(--cyan)',
                    background: `${categoryColors[post.category] || 'var(--cyan)'}15`,
                    border: `1px solid ${categoryColors[post.category] || 'var(--cyan)'}30`,
                    borderRadius: '4px', padding: '3px 8px', letterSpacing: '0.06em',
                  }}>
                    {post.category}
                  </span>
                  <span className="flex items-center gap-1" style={{ color: 'var(--text-secondary)', fontSize: '0.72rem', fontFamily: 'JetBrains Mono, monospace' }}>
                    <Clock size={11} /> {post.readTime}
                  </span>
                </div>

                <h3 style={{ fontWeight: 700, fontSize: '0.97rem', lineHeight: 1.4, marginBottom: '10px' }}>
                  {post.title}
                </h3>

                <p style={{ color: 'var(--text-secondary)', fontSize: '0.84rem', lineHeight: 1.7, flex: 1, marginBottom: '16px' }}>
                  {post.excerpt}
                </p>

                {/* Tags */}
                <div className="flex flex-wrap gap-1.5 mb-4">
                  {post.tags.map(tag => (
                    <span key={tag} style={{
                      fontFamily: 'JetBrains Mono, monospace', fontSize: '0.65rem',
                      color: 'var(--text-secondary)', background: 'rgba(255,255,255,0.04)',
                      border: '1px solid var(--border)', borderRadius: '4px',
                      padding: '2px 7px',
                    }}>#{tag}</span>
                  ))}
                </div>

                {/* Date & CTA */}
                <div className="flex items-center justify-between">
                  <span style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: '0.7rem', color: 'var(--text-secondary)' }}>
                    {post.date}
                  </span>
                  <span className="flex items-center gap-1" style={{ color: 'var(--cyan)', fontSize: '0.78rem', fontFamily: 'JetBrains Mono, monospace', cursor: 'default', opacity: 0.5 }}>
                    Read <ArrowRight size={13} />
                  </span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Subscribe prompt */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={visible ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.5 }}
          className="mt-10 text-center"
        >
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', fontStyle: 'italic' }}>
            More articles in progress. Follow me on{' '}
            <a href="https://github.com/theanh2301" target="_blank" rel="noopener noreferrer"
              style={{ color: 'var(--cyan)', textDecoration: 'none' }}>GitHub</a>{' '}
            to stay updated.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
