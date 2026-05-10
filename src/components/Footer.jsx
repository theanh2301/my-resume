import { Github, Mail, Linkedin, Facebook, Code2, Heart } from 'lucide-react';
import { personal } from '../data/portfolioData';

const quotes = [
  '"Code is poetry written in logic."',
  '"First, solve the problem. Then, write the code."',
  '"Simplicity is the soul of efficiency."',
  '"Make it work, make it right, make it fast."',
];

export default function Footer() {
  const quote = quotes[Math.floor(Math.random() * quotes.length)];

  return (
    <footer className="relative" style={{ borderTop: '1px solid var(--border)' }}>
      {/* Top glow line */}
      <div style={{
        position: 'absolute', top: 0, left: '50%', transform: 'translateX(-50%)',
        width: '200px', height: '1px',
        background: 'linear-gradient(90deg, transparent, var(--cyan), transparent)',
      }} />

      <div className="max-w-6xl mx-auto px-6 py-12">
        <div className="grid md:grid-cols-3 gap-8 mb-10">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-cyan-400 to-violet-500 flex items-center justify-center">
                <Code2 size={16} className="text-white" />
              </div>
              <span style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: '0.9rem', color: 'var(--cyan)' }}>
                theanh<span style={{ color: 'var(--text-secondary)' }}>.dev</span>
              </span>
            </div>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem', lineHeight: 1.7, maxWidth: '260px' }}>
              Final-year IT student · Aspiring Software Engineer · Building mobile & backend experiences.
            </p>
          </div>

          {/* Quick links */}
          <div>
            <div style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: '0.72rem', color: 'var(--text-secondary)', letterSpacing: '0.12em', textTransform: 'uppercase', marginBottom: '14px' }}>
              Navigation
            </div>
            <div className="grid grid-cols-2 gap-x-6 gap-y-2">
              {['About', 'Skills', 'Projects', 'Journey', 'Blog', 'Contact'].map(l => (
                <a
                  key={l}
                  href={`#${l.toLowerCase()}`}
                  style={{ color: 'var(--text-secondary)', textDecoration: 'none', fontSize: '0.85rem', transition: 'color 0.2s' }}
                  onMouseEnter={e => e.target.style.color = 'var(--cyan)'}
                  onMouseLeave={e => e.target.style.color = 'var(--text-secondary)'}
                >
                  {l}
                </a>
              ))}
            </div>
          </div>

          {/* Social */}
          <div>
            <div style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: '0.72rem', color: 'var(--text-secondary)', letterSpacing: '0.12em', textTransform: 'uppercase', marginBottom: '14px' }}>
              Connect
            </div>
            <div className="space-y-2">
              {[
                { icon: <Github size={15} />, label: personal.github.replace('https://', ''), href: personal.github },
                { icon: <Mail size={15} />, label: personal.email, href: `mailto:${personal.email}` },
                { icon: <Linkedin size={15} />, label: 'linkedin.com/in/theanh2301', href: personal.linkedin },
              ].map(s => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2"
                  style={{ color: 'var(--text-secondary)', textDecoration: 'none', fontSize: '0.82rem', transition: 'color 0.2s' }}
                  onMouseEnter={e => e.currentTarget.style.color = 'var(--cyan)'}
                  onMouseLeave={e => e.currentTarget.style.color = 'var(--text-secondary)'}
                >
                  {s.icon} {s.label}
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Quote */}
        <div className="text-center py-6" style={{ borderTop: '1px solid var(--border)', borderBottom: '1px solid var(--border)', marginBottom: '24px' }}>
          <p style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: '0.82rem', color: 'var(--text-secondary)', fontStyle: 'italic' }}>
            {quote}
          </p>
        </div>

        {/* Bottom */}
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div style={{ color: 'var(--text-secondary)', fontSize: '0.8rem', fontFamily: 'JetBrains Mono, monospace' }}>
            © {new Date().getFullYear()} Mai Thế Anh. All rights reserved.
          </div>
          <div className="flex items-center gap-1" style={{ color: 'var(--text-secondary)', fontSize: '0.8rem', fontFamily: 'JetBrains Mono, monospace' }}>
            Built with <Heart size={13} style={{ color: 'var(--orange)', margin: '0 4px' }} /> using React + Vite + TailwindCSS
          </div>
        </div>
      </div>
    </footer>
  );
}
