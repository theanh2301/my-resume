import { motion } from 'framer-motion';
import { Mail, Github, Linkedin, Phone, MapPin, ExternalLink, Send } from 'lucide-react';
import { personal } from '../data/portfolioData';
import { useIntersection } from '../hooks/useIntersection';

const contacts = [
  {
    icon: <Mail size={22} />,
    label: 'Email',
    value: personal.email,
    sub: 'Best way to reach me',
    href: `mailto:${personal.email}`,
    color: '#0284c7',
    darkColor: '#00d4ff',
    primary: true,
  },
  {
    icon: <Github size={22} />,
    label: 'GitHub',
    value: 'github.com/theanh2301',
    sub: 'Check out my projects',
    href: personal.github,
    color: '#374151',
    darkColor: '#e5e7eb',
    primary: false,
  },
  {
    icon: <Linkedin size={22} />,
    label: 'LinkedIn',
    value: 'linkedin.com/in/theanh2301',
    sub: 'Professional network',
    href: personal.linkedin,
    color: '#0077B5',
    darkColor: '#0ea5e9',
    primary: false,
  },
  {
    icon: <Phone size={22} />,
    label: 'Phone / Zalo',
    value: personal.phone,
    sub: 'Available 8am–6pm (GMT+7)',
    href: `tel:${personal.phone}`,
    color: '#16a34a',
    darkColor: '#22c55e',
    primary: false,
  },
  {
    icon: <MapPin size={22} />,
    label: 'Location',
    value: 'Hanoi, Vietnam',
    sub: 'Nam Từ Liêm, Hà Nội',
    href: null,
    color: '#ea580c',
    darkColor: '#ff6b35',
    primary: false,
  },
];

const openRoles = [
  { title: 'Mobile Developer Intern', stack: 'Flutter · Android (Java)', icon: '📱' },
  { title: 'Java Backend Intern', stack: 'Spring Boot · PostgreSQL · REST API', icon: '☕' },
  { title: 'Fullstack Developer (Fresher)', stack: 'React · Spring Boot · SQL', icon: '🔗' },
];

export default function Contact() {
  const [ref, visible] = useIntersection();

  return (
    <section id="contact" className="py-24 relative" ref={ref}>
      <div className="max-w-6xl mx-auto px-6">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={visible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <div className="section-label" style={{ justifyContent: 'center', display: 'flex' }}>
            07 / Contact
          </div>
          <h2 className="section-title gradient-text-cyan">Let's Connect</h2>
          <p style={{ color: 'var(--text-secondary)', marginTop: '12px', fontSize: '1rem', maxWidth: '480px', margin: '12px auto 0' }}>
            Open to internship, fresher roles, and collaborations. Reach out through any channel below.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-10">

          {/* Left: Contact cards */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={visible ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.15 }}
          >
            <div style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: '0.76rem', color: 'var(--text-secondary)', marginBottom: '16px' }}>
              // reach out directly
            </div>

            <div className="flex flex-col gap-3">
              {contacts.map((c, i) => (
                <motion.div
                  key={c.label}
                  initial={{ opacity: 0, y: 16 }}
                  animate={visible ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: 0.2 + i * 0.08 }}
                >
                  {c.href ? (
                    <a
                      href={c.href}
                      target={c.href.startsWith('http') ? '_blank' : undefined}
                      rel="noopener noreferrer"
                      className="glass-card"
                      style={{
                        display: 'flex', alignItems: 'center', gap: '14px',
                        padding: '14px 18px', borderRadius: '14px', textDecoration: 'none',
                        borderLeft: c.primary ? `3px solid var(--cyan)` : '1px solid var(--border)',
                      }}
                    >
                      <div style={{
                        width: '46px', height: '46px', borderRadius: '12px', flexShrink: 0,
                        background: `${c.color}14`,
                        border: `1px solid ${c.color}30`,
                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                        color: c.color,
                      }}>
                        {c.icon}
                      </div>
                      <div style={{ flex: 1, minWidth: 0 }}>
                        <div style={{ fontSize: '0.7rem', color: 'var(--text-secondary)', fontFamily: 'JetBrains Mono, monospace', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '2px' }}>
                          {c.label}
                        </div>
                        <div style={{ fontWeight: 600, fontSize: '0.9rem', color: 'var(--text-primary)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                          {c.value}
                        </div>
                        <div style={{ fontSize: '0.76rem', color: 'var(--text-secondary)', marginTop: '1px' }}>{c.sub}</div>
                      </div>
                      {c.href.startsWith('http') && (
                        <ExternalLink size={14} style={{ color: 'var(--text-secondary)', flexShrink: 0 }} />
                      )}
                    </a>
                  ) : (
                    <div
                      className="glass-card"
                      style={{ display: 'flex', alignItems: 'center', gap: '14px', padding: '14px 18px', borderRadius: '14px' }}
                    >
                      <div style={{
                        width: '46px', height: '46px', borderRadius: '12px', flexShrink: 0,
                        background: `${c.color}14`, border: `1px solid ${c.color}30`,
                        display: 'flex', alignItems: 'center', justifyContent: 'center', color: c.color,
                      }}>
                        {c.icon}
                      </div>
                      <div>
                        <div style={{ fontSize: '0.7rem', color: 'var(--text-secondary)', fontFamily: 'JetBrains Mono, monospace', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '2px' }}>
                          {c.label}
                        </div>
                        <div style={{ fontWeight: 600, fontSize: '0.9rem' }}>{c.value}</div>
                        <div style={{ fontSize: '0.76rem', color: 'var(--text-secondary)', marginTop: '1px' }}>{c.sub}</div>
                      </div>
                    </div>
                  )}
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Right: Availability + Open roles */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={visible ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.25 }}
            className="flex flex-col gap-5"
          >
            {/* Status */}
            <div style={{
              background: 'rgba(34,197,94,0.06)',
              border: '1px solid rgba(34,197,94,0.25)',
              borderRadius: '16px', padding: '20px',
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '10px' }}>
                <div style={{ width: '10px', height: '10px', borderRadius: '50%', background: '#22c55e', animation: 'pulse-glow 1.5s ease-in-out infinite', flexShrink: 0 }} />
                <span style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: '0.78rem', color: '#16a34a', letterSpacing: '0.1em', fontWeight: 600 }}>
                  AVAILABLE FOR OPPORTUNITIES
                </span>
              </div>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.88rem', lineHeight: 1.7 }}>
                Currently a final-year student, graduating <strong style={{ color: 'var(--text-primary)' }}>2026</strong>. Open to{' '}
                <strong style={{ color: 'var(--text-primary)' }}>internship</strong> and{' '}
                <strong style={{ color: 'var(--text-primary)' }}>fresher</strong> positions — can start soon.
              </p>
            </div>

            {/* Open roles */}
            <div className="glass-card" style={{ borderRadius: '16px', padding: '20px' }}>
              <div style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: '0.74rem', color: 'var(--text-secondary)', marginBottom: '14px', letterSpacing: '0.08em' }}>
                // roles I'm interested in
              </div>
              <div className="flex flex-col gap-3">
                {openRoles.map((r) => (
                  <div key={r.title} style={{
                    display: 'flex', alignItems: 'flex-start', gap: '12px',
                    padding: '12px', borderRadius: '10px',
                    background: 'var(--bg-primary)',
                    border: '1px solid var(--border)',
                  }}>
                    <span style={{ fontSize: '1.4rem', lineHeight: 1, flexShrink: 0 }}>{r.icon}</span>
                    <div>
                      <div style={{ fontWeight: 600, fontSize: '0.88rem' }}>{r.title}</div>
                      <div style={{ color: 'var(--cyan)', fontFamily: 'JetBrains Mono, monospace', fontSize: '0.72rem', marginTop: '2px' }}>
                        {r.stack}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Email CTA */}
            <a
              href={`mailto:${personal.email}?subject=Opportunity for Mai The Anh&body=Hi Mai The Anh, I came across your portfolio and would like to connect.`}
              style={{
                display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px',
                padding: '16px', borderRadius: '14px',
                background: 'linear-gradient(135deg, var(--cyan), var(--violet))',
                color: '#fff', textDecoration: 'none',
                fontFamily: 'JetBrains Mono, monospace', fontSize: '0.9rem', fontWeight: 700,
                letterSpacing: '0.06em',
                boxShadow: '0 6px 24px rgba(2,132,199,0.35)',
                transition: 'all 0.3s',
              }}
              onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-2px)'; e.currentTarget.style.boxShadow = '0 12px 36px rgba(2,132,199,0.45)'; }}
              onMouseLeave={e => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = '0 6px 24px rgba(2,132,199,0.35)'; }}
            >
              <Send size={18} />
              Send Email to becam0582@gmail.com
            </a>

            <p style={{ textAlign: 'center', fontSize: '0.78rem', color: 'var(--text-secondary)', fontFamily: 'JetBrains Mono, monospace' }}>
              Clicking opens your email app — no third-party required.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
