import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Github, Mail, Download, ArrowRight, MapPin, ChevronDown, FileText, Eye } from 'lucide-react';
import { personal, roles } from '../data/portfolioData';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.14, delayChildren: 0.3 } },
};
const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] } },
};

const TypingEffect = ({ words, speed = 80, pause = 2000 }) => {
  const [text, setText] = useState('');
  const [wordIndex, setWordIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const current = words[wordIndex];
    let timeout;
    if (!deleting && charIndex < current.length) {
      timeout = setTimeout(() => setCharIndex(c => c + 1), speed);
    } else if (!deleting && charIndex === current.length) {
      timeout = setTimeout(() => setDeleting(true), pause);
    } else if (deleting && charIndex > 0) {
      timeout = setTimeout(() => setCharIndex(c => c - 1), speed / 2);
    } else if (deleting && charIndex === 0) {
      setDeleting(false);
      setWordIndex(i => (i + 1) % words.length);
    }
    setText(current.substring(0, charIndex));
    return () => clearTimeout(timeout);
  }, [charIndex, deleting, wordIndex, words, speed, pause]);

  return (
    <span style={{ color: 'var(--cyan)', fontFamily: 'JetBrains Mono, monospace' }}>
      {text}
      <span style={{ borderRight: '2px solid var(--cyan)', marginLeft: '2px', animation: 'blink 0.8s step-end infinite' }} />
    </span>
  );
};

export default function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden grid-bg"
      style={{ paddingTop: '80px' }}
    >
      {/* Background blobs — subtle on both themes */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div style={{
          position: 'absolute', width: '600px', height: '600px', borderRadius: '50%',
          background: 'radial-gradient(circle, var(--cyan-dim) 0%, transparent 70%)',
          top: '-200px', right: '-200px', filter: 'blur(60px)',
        }} />
        <div style={{
          position: 'absolute', width: '500px', height: '500px', borderRadius: '50%',
          background: 'radial-gradient(circle, var(--violet-dim) 0%, transparent 70%)',
          bottom: '-100px', left: '-100px', filter: 'blur(60px)',
        }} />
      </div>

      <div className="max-w-6xl mx-auto px-6 relative z-10">
        <div className="grid md:grid-cols-2 gap-12 items-center">

          {/* Left: Text content */}
          <motion.div variants={containerVariants} initial="hidden" animate="visible">

            {/* Availability badge */}
            <motion.div variants={itemVariants} className="mb-5">
              <span style={{
                display: 'inline-flex', alignItems: 'center', gap: '7px',
                fontFamily: 'JetBrains Mono, monospace', fontSize: '0.72rem',
                color: 'var(--cyan)', background: 'var(--cyan-dim)',
                border: '1px solid var(--border)', borderRadius: '4px',
                padding: '5px 13px', letterSpacing: '0.08em',
              }}>
                <span style={{ width: '7px', height: '7px', borderRadius: '50%', background: '#22c55e', animation: 'pulse-glow 1.5s ease-in-out infinite', flexShrink: 0 }} />
                📍 Hanoi, Vietnam · Open to Work
              </span>
            </motion.div>

            {/* Name */}
            <motion.h1 variants={itemVariants} style={{
              fontFamily: 'Bebas Neue, cursive',
              fontSize: 'clamp(3rem, 7vw, 5.5rem)',
              lineHeight: 0.95, letterSpacing: '0.03em', marginBottom: '10px',
            }}>
              <span style={{ color: 'var(--text-primary)' }}>Mai </span>
              <span className="gradient-text-cyan">Thế Anh</span>
            </motion.h1>

            {/* Meta */}
            <motion.p variants={itemVariants} style={{
              fontSize: '0.88rem', color: 'var(--text-secondary)', marginBottom: '14px',
              fontFamily: 'JetBrains Mono, monospace',
            }}>
              East Asia University of Technology · GPA {personal.gpa} · TOEIC {personal.toeic}
            </motion.p>

            {/* Typing effect */}
            <motion.div variants={itemVariants} style={{ marginBottom: '24px', minHeight: '38px' }}>
              <span style={{ fontSize: 'clamp(1.1rem, 2.5vw, 1.5rem)', fontWeight: 600 }}>
                I'm a <TypingEffect words={roles} />
              </span>
            </motion.div>

            {/* Short bio */}
            <motion.p variants={itemVariants} style={{
              color: 'var(--text-secondary)', fontSize: '0.96rem', lineHeight: 1.8,
              maxWidth: '460px', marginBottom: '30px',
            }}>
              Passionate about building performant mobile apps and robust backend systems.
              Hands-on with{' '}
              <span style={{ color: 'var(--cyan)', fontWeight: 600 }}>Flutter</span>,{' '}
              <span style={{ color: 'var(--violet)', fontWeight: 600 }}>Spring Boot</span>, and{' '}
              <span style={{ color: 'var(--orange)', fontWeight: 600 }}>ReactJS</span>.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div variants={itemVariants} className="flex flex-wrap gap-3 mb-6">
              {/* Primary — View Projects */}
              <a
                href="#projects"
                onClick={e => { e.preventDefault(); document.querySelector('#projects')?.scrollIntoView({ behavior: 'smooth' }); }}
                className="btn-primary"
              >
                View Projects <ArrowRight size={16} />
              </a>

              {/* CV — highlighted */}
              <a
                href="#cv"
                onClick={e => { e.preventDefault(); document.querySelector('#cv')?.scrollIntoView({ behavior: 'smooth' }); }}
                style={{
                  display: 'inline-flex', alignItems: 'center', gap: '8px',
                  padding: '11px 22px',
                  background: 'var(--cyan-dim)',
                  border: '2px solid var(--cyan)',
                  borderRadius: '8px', color: 'var(--cyan)',
                  fontFamily: 'JetBrains Mono, monospace',
                  fontSize: '0.85rem', fontWeight: 700, letterSpacing: '0.06em',
                  textDecoration: 'none', cursor: 'pointer',
                  transition: 'all 0.3s ease',
                }}
                onMouseEnter={e => { e.currentTarget.style.background = 'var(--cyan)'; e.currentTarget.style.color = '#fff'; e.currentTarget.style.transform = 'translateY(-2px)'; }}
                onMouseLeave={e => { e.currentTarget.style.background = 'var(--cyan-dim)'; e.currentTarget.style.color = 'var(--cyan)'; e.currentTarget.style.transform = 'translateY(0)'; }}
              >
                <Eye size={16} /> View CV
              </a>

              {/* Download CV */}
              <a
                href={personal.cvUrl}
                download="CV_Mai_The_Anh.pdf"
                style={{
                  display: 'inline-flex', alignItems: 'center', gap: '8px',
                  padding: '11px 22px',
                  background: 'rgba(124,58,237,0.1)',
                  border: '1px solid rgba(124,58,237,0.35)',
                  borderRadius: '8px', color: 'var(--violet)',
                  fontFamily: 'JetBrains Mono, monospace',
                  fontSize: '0.85rem', fontWeight: 600, letterSpacing: '0.06em',
                  textDecoration: 'none', cursor: 'pointer',
                  transition: 'all 0.3s ease',
                }}
                onMouseEnter={e => { e.currentTarget.style.background = 'rgba(124,58,237,0.18)'; e.currentTarget.style.transform = 'translateY(-2px)'; }}
                onMouseLeave={e => { e.currentTarget.style.background = 'rgba(124,58,237,0.1)'; e.currentTarget.style.transform = 'translateY(0)'; }}
              >
                <Download size={15} /> Download CV
              </a>

              {/* Contact */}
              <a
                href="#contact"
                onClick={e => { e.preventDefault(); document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' }); }}
                className="btn-outline"
              >
                <Mail size={15} /> Contact Me
              </a>
            </motion.div>

            {/* Social */}
            <motion.div variants={itemVariants} className="flex flex-wrap items-center gap-4">
              <a href={personal.github} target="_blank" rel="noopener noreferrer"
                style={{ color: 'var(--text-secondary)', textDecoration: 'none', fontSize: '0.84rem', display: 'flex', alignItems: 'center', gap: '5px', transition: 'color 0.2s' }}
                onMouseEnter={e => e.currentTarget.style.color = 'var(--cyan)'}
                onMouseLeave={e => e.currentTarget.style.color = 'var(--text-secondary)'}>
                <Github size={16} /> GitHub
              </a>
              <a href={`mailto:${personal.email}`}
                style={{ color: 'var(--text-secondary)', textDecoration: 'none', fontSize: '0.84rem', display: 'flex', alignItems: 'center', gap: '5px', transition: 'color 0.2s' }}
                onMouseEnter={e => e.currentTarget.style.color = 'var(--cyan)'}
                onMouseLeave={e => e.currentTarget.style.color = 'var(--text-secondary)'}>
                <Mail size={16} /> Email
              </a>
              <span style={{ color: 'var(--text-secondary)', fontSize: '0.84rem', display: 'flex', alignItems: 'center', gap: '5px' }}>
                <MapPin size={14} /> Hanoi, VN
              </span>
            </motion.div>
          </motion.div>

          {/* Right: Avatar + Stats */}
          <motion.div
            initial={{ opacity: 0, x: 60 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.9, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col items-center gap-5"
          >
            {/* Avatar */}
            <div className="relative animate-float" style={{ position: 'relative' }}>
              <div style={{
                width: '190px', height: '190px', borderRadius: '50%',
                background: 'conic-gradient(var(--cyan), var(--violet), var(--orange), var(--cyan))',
                animation: 'rotate-slow 6s linear infinite',
                padding: '3px',
              }}>
                <div style={{
                  width: '100%', height: '100%', borderRadius: '50%',
                  background: 'var(--bg-secondary)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontSize: '4rem',
                  border: '5px solid var(--bg-primary)',
                }}>👨‍💻</div>
              </div>
              {/* Status */}
              <div style={{
                position: 'absolute', bottom: '12px', right: '-18px',
                background: 'var(--bg-secondary)', border: '1px solid rgba(34,197,94,0.4)',
                borderRadius: '999px', padding: '5px 11px',
                fontFamily: 'JetBrains Mono, monospace', fontSize: '0.64rem', color: '#22c55e',
                display: 'flex', alignItems: 'center', gap: '5px', zIndex: 2,
                boxShadow: 'var(--shadow)',
              }}>
                <span style={{ width: '7px', height: '7px', borderRadius: '50%', background: '#22c55e', animation: 'pulse-glow 1.5s ease-in-out infinite' }} />
                Open to work
              </div>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-3 w-full">
              {[
                { value: '4+', label: 'Projects' },
                { value: '3.18', label: 'GPA / 4.0' },
                { value: '685', label: 'TOEIC' },
              ].map(stat => (
                <div key={stat.label} className="glass-card text-center py-4 rounded-xl">
                  <div style={{
                    fontFamily: 'Bebas Neue, cursive', fontSize: '1.7rem', lineHeight: 1,
                    background: 'linear-gradient(135deg, var(--cyan), var(--violet))',
                    WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text',
                  }}>{stat.value}</div>
                  <div style={{ fontSize: '0.66rem', color: 'var(--text-secondary)', marginTop: '3px', fontFamily: 'JetBrains Mono, monospace' }}>
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>

            {/* Stack preview */}
            <div className="glass-card rounded-2xl p-4 w-full">
              <div style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: '0.66rem', color: 'var(--text-secondary)', marginBottom: '8px' }}>
                // current stack
              </div>
              <div className="flex flex-wrap gap-2">
                {['Flutter', 'Spring Boot', 'ReactJS', 'Java', 'Python'].map(t => (
                  <span key={t} className="tech-tag">{t}</span>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Scroll hint */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.6 }}
        style={{ position: 'absolute', bottom: '28px', left: '50%', transform: 'translateX(-50%)', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '6px', color: 'var(--text-secondary)' }}
      >
        <span style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: '0.62rem', letterSpacing: '0.2em', textTransform: 'uppercase' }}>scroll</span>
        <ChevronDown size={16} style={{ animation: 'float 2s ease-in-out infinite' }} />
      </motion.div>
    </section>
  );
}
