import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Github, ExternalLink, Users, Calendar, ChevronDown, ChevronUp } from 'lucide-react';
import { projects } from '../data/portfolioData';
import { useIntersection } from '../hooks/useIntersection';

const categories = ['All', 'AI/ML', 'Mobile', 'Fullstack', 'Web'];

function ProjectCard({ project, index, visible }) {
  const [expanded, setExpanded] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      animate={visible ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.12 }}
      className="glass-card card-lift rounded-2xl overflow-hidden flex flex-col"
      style={{ height: 'fit-content' }}
    >
      {/* Project visual */}
      <div style={{
        height: '180px', background: project.fallbackBg,
        position: 'relative', overflow: 'hidden',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
      }}>
        {/* Grid overlay */}
        <div style={{
          position: 'absolute', inset: 0,
          backgroundImage: 'linear-gradient(rgba(0,212,255,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(0,212,255,0.05) 1px, transparent 1px)',
          backgroundSize: '30px 30px',
        }} />
        {/* Emoji icon */}
        <span style={{ fontSize: '3.5rem', zIndex: 1, filter: 'drop-shadow(0 0 20px rgba(0,212,255,0.5))' }}>
          {project.category === 'AI/ML' ? '🤖' : project.category === 'Mobile' ? '📱' : project.category === 'Fullstack' ? '🔗' : '🌐'}
        </span>
        {/* Featured badge */}
        {project.featured && (
          <div style={{
            position: 'absolute', top: '12px', right: '12px',
            background: 'linear-gradient(135deg, var(--cyan), var(--violet))',
            borderRadius: '4px', padding: '3px 10px',
            fontFamily: 'JetBrains Mono, monospace', fontSize: '0.65rem',
            fontWeight: 600, letterSpacing: '0.1em', color: '#fff',
          }}>
            FEATURED
          </div>
        )}
        {/* Category badge */}
        <div style={{
          position: 'absolute', top: '12px', left: '12px',
          background: 'rgba(0,0,0,0.5)', backdropFilter: 'blur(8px)',
          border: '1px solid var(--border)', borderRadius: '4px',
          padding: '3px 10px', fontFamily: 'JetBrains Mono, monospace',
          fontSize: '0.65rem', color: 'var(--text-secondary)',
        }}>
          {project.category}
        </div>
      </div>

      {/* Content */}
      <div className="p-5 flex flex-col flex-1">
        {/* Meta */}
        <div className="flex items-center gap-4 mb-3" style={{ color: 'var(--text-secondary)', fontSize: '0.75rem', fontFamily: 'JetBrains Mono, monospace' }}>
          <span className="flex items-center gap-1.5">
            <Calendar size={12} /> {project.period}
          </span>
          <span className="flex items-center gap-1.5">
            <Users size={12} /> Team of {project.teamSize}
          </span>
        </div>

        <h3 style={{ fontWeight: 700, fontSize: '1.05rem', marginBottom: '10px', lineHeight: 1.3 }}>
          {project.title}
        </h3>

        <p style={{ color: 'var(--text-secondary)', fontSize: '0.875rem', lineHeight: 1.7, marginBottom: '14px', flex: 1 }}>
          {expanded ? project.longDesc : project.description}
        </p>

        {/* Toggle expand */}
        <button
          onClick={() => setExpanded(e => !e)}
          className="flex items-center gap-1 mb-4 text-xs transition-colors"
          style={{ color: 'var(--cyan)', fontFamily: 'JetBrains Mono, monospace', background: 'none', border: 'none', cursor: 'pointer', padding: 0 }}
        >
          {expanded ? <><ChevronUp size={14} /> Less</> : <><ChevronDown size={14} /> More</>}
        </button>

        {/* Tech tags */}
        <div className="flex flex-wrap gap-2 mb-4">
          {project.tags.map(tag => (
            <span key={tag} className="tech-tag">{tag}</span>
          ))}
        </div>

        {/* Action buttons */}
        <div className="flex gap-2 mt-auto">
          <a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-lg text-sm transition-all duration-200"
            style={{
              background: 'rgba(255,255,255,0.04)', border: '1px solid var(--border)',
              color: 'var(--text-primary)', textDecoration: 'none', fontFamily: 'JetBrains Mono, monospace', fontSize: '0.78rem',
            }}
            onMouseEnter={e => { e.currentTarget.style.borderColor = 'var(--cyan)'; e.currentTarget.style.color = 'var(--cyan)'; }}
            onMouseLeave={e => { e.currentTarget.style.borderColor = 'var(--border)'; e.currentTarget.style.color = 'var(--text-primary)'; }}
          >
            <Github size={14} /> GitHub
          </a>
          {project.demo ? (
            <a
              href={project.demo}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-lg text-sm transition-all duration-200"
              style={{
                background: 'linear-gradient(135deg, var(--cyan), var(--violet))', border: 'none',
                color: '#fff', textDecoration: 'none', fontFamily: 'JetBrains Mono, monospace', fontSize: '0.78rem', cursor: 'pointer',
              }}
            >
              <ExternalLink size={14} /> Demo
            </a>
          ) : (
            <div
              className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-lg text-sm"
              style={{
                background: 'rgba(255,255,255,0.02)', border: '1px solid var(--border)',
                color: 'var(--text-secondary)', fontFamily: 'JetBrains Mono, monospace', fontSize: '0.78rem',
              }}
            >
              <ExternalLink size={14} /> No Demo
            </div>
          )}
        </div>
      </div>
    </motion.div>
  );
}

export default function Projects() {
  const [ref, visible] = useIntersection();
  const [activeCategory, setActiveCategory] = useState('All');

  const filtered = activeCategory === 'All'
    ? projects
    : projects.filter(p => p.category === activeCategory);

  return (
    <section id="projects" className="py-24 relative" ref={ref}
      style={{ background: 'linear-gradient(180deg, transparent 0%, rgba(123,47,255,0.02) 50%, transparent 100%)' }}>
      <div className="max-w-6xl mx-auto px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={visible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="mb-12"
        >
          <div style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: '0.8rem', color: 'var(--cyan)', letterSpacing: '0.15em', textTransform: 'uppercase', marginBottom: '12px' }}>
            03 / Projects
          </div>
          <h2 className="section-title gradient-text-cyan">What I've Built</h2>
          <p style={{ color: 'var(--text-secondary)', marginTop: '12px', maxWidth: '520px', fontSize: '0.97rem' }}>
            Real-world projects — from AI systems to mobile apps and web platforms.
          </p>
        </motion.div>

        {/* Category filter */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={visible ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.2 }}
          className="flex flex-wrap gap-2 mb-10"
        >
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              style={{
                padding: '7px 18px', borderRadius: '6px', cursor: 'pointer', fontSize: '0.82rem',
                fontFamily: 'JetBrains Mono, monospace', transition: 'all 0.2s ease',
                background: activeCategory === cat ? 'linear-gradient(135deg, var(--cyan), var(--violet))' : 'rgba(255,255,255,0.04)',
                border: activeCategory === cat ? 'none' : '1px solid var(--border)',
                color: activeCategory === cat ? '#fff' : 'var(--text-secondary)',
                fontWeight: activeCategory === cat ? 600 : 400,
              }}
            >
              {cat}
            </button>
          ))}
        </motion.div>

        {/* Projects grid */}
        <AnimatePresence mode="wait">
          <div className="grid md:grid-cols-2 lg:grid-cols-2 gap-6">
            {filtered.map((project, i) => (
              <ProjectCard key={project.id} project={project} index={i} visible={visible} />
            ))}
          </div>
        </AnimatePresence>

        {/* More on GitHub */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={visible ? { opacity: 1 } : {}}
          transition={{ delay: 0.8 }}
          className="text-center mt-12"
        >
          <a
            href="https://github.com/theanh2301"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 py-3 px-6 rounded-xl transition-all duration-200"
            style={{
              border: '1px solid var(--border)', color: 'var(--text-secondary)',
              textDecoration: 'none', fontFamily: 'JetBrains Mono, monospace', fontSize: '0.85rem',
            }}
            onMouseEnter={e => { e.currentTarget.style.borderColor = 'var(--cyan)'; e.currentTarget.style.color = 'var(--cyan)'; }}
            onMouseLeave={e => { e.currentTarget.style.borderColor = 'var(--border)'; e.currentTarget.style.color = 'var(--text-secondary)'; }}
          >
            <Github size={16} /> View more on GitHub
          </a>
        </motion.div>
      </div>
    </section>
  );
}
