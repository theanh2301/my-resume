import { useState } from 'react';
import { motion } from 'framer-motion';
import { Download, Eye, FileText, Star, ExternalLink } from 'lucide-react';
import { personal } from '../data/portfolioData';
import { useIntersection } from '../hooks/useIntersection';

const highlights = [
  { icon: '🎓', label: 'Education', value: 'B.Sc. Information Technology', sub: 'EAUT · 2022–2026' },
  { icon: '📊', label: 'GPA', value: '3.18 / 4.0', sub: 'East Asia University' },
  { icon: '🌍', label: 'English', value: 'TOEIC 685', sub: 'IIG Vietnam · 2026' },
  { icon: '📍', label: 'Location', value: 'Hanoi, Vietnam', sub: 'Available immediately' },
];

export default function CVSection() {
  const [ref, visible] = useIntersection();
  const [viewing, setViewing] = useState(false);

  return (
    <section
      id="cv"
      ref={ref}
      style={{
        padding: '80px 0',
        position: 'relative',
        background: 'linear-gradient(180deg, var(--bg-primary) 0%, var(--cyan-dim) 50%, var(--bg-primary) 100%)',
        borderTop: '1px solid var(--border)',
        borderBottom: '1px solid var(--border)',
      }}
    >
      {/* Subtle top accent line */}
      <div style={{
        position: 'absolute', top: 0, left: '50%', transform: 'translateX(-50%)',
        width: '300px', height: '3px',
        background: 'linear-gradient(90deg, transparent, var(--cyan), var(--violet), transparent)',
        borderRadius: '999px',
      }} />

      <div className="max-w-6xl mx-auto px-6">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={visible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-12"
        >
          <div className="section-label" style={{ justifyContent: 'center', display: 'flex' }}>
            📄 Curriculum Vitae
          </div>
          <h2 className="section-title gradient-text-cyan">My Resume</h2>
          <p style={{ color: 'var(--text-secondary)', marginTop: '12px', fontSize: '1rem', maxWidth: '500px', margin: '12px auto 0' }}>
            View or download my full CV — all experience, skills, and projects in one place.
          </p>
        </motion.div>

        {/* Main CV card */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={visible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.15 }}
          className="glass-card"
          style={{ borderRadius: '24px', overflow: 'hidden', border: '1px solid var(--border)' }}
        >
          {/* Top gradient bar */}
          <div style={{ height: '5px', background: 'linear-gradient(90deg, var(--cyan), var(--violet), var(--orange))' }} />

          <div className="p-8">
            <div className="grid md:grid-cols-2 gap-10 items-center mb-10">

              {/* Left: Identity */}
              <div>
                <div className="flex items-center gap-4 mb-5">
                  <div style={{
                    width: '72px', height: '72px', borderRadius: '18px',
                    background: 'linear-gradient(135deg, var(--cyan-dim), var(--violet-dim))',
                    border: '2px solid var(--border)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    fontSize: '2.2rem', flexShrink: 0,
                  }}>👨‍💻</div>
                  <div>
                    <h3 style={{ fontFamily: 'Bebas Neue, cursive', fontSize: '2rem', letterSpacing: '0.04em', lineHeight: 1.1 }}>
                      Mai Thế Anh
                    </h3>
                    <p style={{ color: 'var(--cyan)', fontFamily: 'JetBrains Mono, monospace', fontSize: '0.8rem', marginTop: '4px', fontWeight: 600 }}>
                      Mobile Developer · Java Backend · Fullstack
                    </p>
                    <p style={{ color: 'var(--text-secondary)', fontSize: '0.82rem', marginTop: '2px' }}>
                      becam0582@gmail.com · 0984182134
                    </p>
                  </div>
                </div>

                <p style={{ color: 'var(--text-secondary)', fontSize: '0.92rem', lineHeight: 1.8, marginBottom: '20px' }}>
                  Final-year IT student with hands-on experience in Flutter, Java Spring Boot, and Android development.
                  Built real-world projects including an AI object detection system and a university mobile app.
                  Seeking internship or fresher positions.
                </p>

                {/* Quick skill tags */}
                <div className="flex flex-wrap gap-2">
                  {['Flutter', 'Spring Boot', 'Java', 'Python/AI', 'Android', 'ReactJS', 'PostgreSQL', 'Docker'].map(t => (
                    <span key={t} className="tech-tag">{t}</span>
                  ))}
                </div>
              </div>

              {/* Right: Highlights */}
              <div className="grid grid-cols-2 gap-3">
                {highlights.map((h, i) => (
                  <motion.div
                    key={h.label}
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={visible ? { opacity: 1, scale: 1 } : {}}
                    transition={{ delay: 0.3 + i * 0.08 }}
                    style={{
                      background: 'var(--bg-primary)',
                      border: '1px solid var(--border)',
                      borderRadius: '12px',
                      padding: '16px',
                      transition: 'all 0.3s',
                    }}
                    onMouseEnter={e => { e.currentTarget.style.borderColor = 'var(--cyan)'; e.currentTarget.style.boxShadow = 'var(--shadow-lg)'; }}
                    onMouseLeave={e => { e.currentTarget.style.borderColor = 'var(--border)'; e.currentTarget.style.boxShadow = 'none'; }}
                  >
                    <span style={{ fontSize: '1.5rem', display: 'block', marginBottom: '8px' }}>{h.icon}</span>
                    <div style={{ fontSize: '0.68rem', color: 'var(--text-secondary)', fontFamily: 'JetBrains Mono, monospace', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '4px' }}>
                      {h.label}
                    </div>
                    <div style={{ fontWeight: 700, fontSize: '0.9rem', color: 'var(--cyan)', lineHeight: 1.2 }}>{h.value}</div>
                    <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', marginTop: '2px' }}>{h.sub}</div>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* CTA Row */}
            <div style={{
              display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'center',
              gap: '14px', padding: '24px',
              background: 'var(--bg-primary)',
              borderRadius: '16px',
              border: '1px solid var(--border)',
              marginBottom: viewing ? '24px' : '0',
            }}>
              {/* Download — primary CTA */}
              <a
                href={personal.cvUrl}
                download="CV_Mai_The_Anh.pdf"
                className="cv-download-btn"
              >
                <Download size={22} strokeWidth={2.5} />
                Download CV (PDF)
              </a>

              {/* View inline toggle */}
              <button
                onClick={() => setViewing(v => !v)}
                style={{
                  display: 'inline-flex', alignItems: 'center', gap: '10px',
                  padding: '15px 32px',
                  background: viewing ? 'var(--cyan-dim)' : 'transparent',
                  border: `2px solid ${viewing ? 'var(--cyan)' : 'var(--border)'}`,
                  borderRadius: '12px',
                  color: viewing ? 'var(--cyan)' : 'var(--text-primary)',
                  fontFamily: 'JetBrains Mono, monospace',
                  fontSize: '0.95rem', fontWeight: 600, letterSpacing: '0.06em',
                  cursor: 'pointer', transition: 'all 0.3s',
                }}
                onMouseEnter={e => { if (!viewing) { e.currentTarget.style.borderColor = 'var(--cyan)'; e.currentTarget.style.color = 'var(--cyan)'; } }}
                onMouseLeave={e => { if (!viewing) { e.currentTarget.style.borderColor = 'var(--border)'; e.currentTarget.style.color = 'var(--text-primary)'; } }}
              >
                <Eye size={20} />
                {viewing ? 'Close Viewer' : 'View CV Online'}
              </button>

              <div style={{ color: 'var(--text-secondary)', fontSize: '0.82rem', fontFamily: 'JetBrains Mono, monospace', textAlign: 'center' }}>
                📋 PDF · Updated 2026
              </div>
            </div>

            {/* Inline PDF Viewer */}
            {viewing && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.4 }}
              >
                <div style={{ marginTop: '4px', borderRadius: '16px', overflow: 'hidden', border: '1px solid var(--border)', background: '#fff' }}>
                  {/* Viewer toolbar */}
                  <div style={{
                    display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                    padding: '10px 16px',
                    background: 'var(--bg-primary)',
                    borderBottom: '1px solid var(--border)',
                  }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontFamily: 'JetBrains Mono, monospace', fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                      <FileText size={14} style={{ color: 'var(--cyan)' }} />
                      CV_Mai_The_Anh.pdf
                    </div>
                    <div style={{ display: 'flex', gap: '8px' }}>
                      <a
                        href={personal.cvUrl}
                        download="CV_Mai_The_Anh.pdf"
                        style={{ display: 'inline-flex', alignItems: 'center', gap: '5px', padding: '5px 12px', background: 'var(--cyan-dim)', border: '1px solid var(--border)', borderRadius: '6px', color: 'var(--cyan)', fontFamily: 'JetBrains Mono, monospace', fontSize: '0.72rem', textDecoration: 'none', cursor: 'pointer' }}
                      >
                        <Download size={13} /> Download
                      </a>
                      <a
                        href={personal.cvUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        style={{ display: 'inline-flex', alignItems: 'center', gap: '5px', padding: '5px 12px', background: 'transparent', border: '1px solid var(--border)', borderRadius: '6px', color: 'var(--text-secondary)', fontFamily: 'JetBrains Mono, monospace', fontSize: '0.72rem', textDecoration: 'none', cursor: 'pointer' }}
                      >
                        <ExternalLink size={13} /> Open Tab
                      </a>
                    </div>
                  </div>

                  {/* PDF iframe */}
                  <iframe
                    src={`${personal.cvUrl}#toolbar=0&navpanes=0`}
                    className="cv-viewer-frame"
                    title="CV Mai Thế Anh"
                  >
                    {/* Fallback if iframe not supported */}
                    <div style={{ padding: '40px', textAlign: 'center', color: 'var(--text-secondary)' }}>
                      <p>PDF viewer not supported in this browser.</p>
                      <a href={personal.cvUrl} download style={{ color: 'var(--cyan)' }}>Click here to download the CV</a>
                    </div>
                  </iframe>
                </div>

                {/* Hint note */}
                <p style={{ textAlign: 'center', color: 'var(--text-secondary)', fontSize: '0.78rem', fontFamily: 'JetBrains Mono, monospace', marginTop: '10px' }}>
                  💡 Tip: To add your CV, place it at <code style={{ color: 'var(--cyan)' }}>public/cv.pdf</code>
                </p>
              </motion.div>
            )}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
