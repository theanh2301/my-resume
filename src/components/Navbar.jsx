import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Moon, Sun, Menu, X, Code2, FileText } from 'lucide-react';

const navLinks = [
  { label: 'About', href: '#about' },
  { label: 'CV / Resume', href: '#cv', highlight: true },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Journey', href: '#journey' },
  { label: 'Blog', href: '#blog' },
  { label: 'Contact', href: '#contact' },
];

export default function Navbar({ theme, toggleTheme }) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive] = useState('');
  const isDark = theme === 'dark';

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNav = (href) => {
    setMenuOpen(false);
    setActive(href);
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      <motion.nav
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'navbar-glass py-3' : 'py-4'}`}
        style={{ background: scrolled ? 'var(--nav-bg)' : 'transparent', backdropFilter: scrolled ? 'blur(20px)' : 'none', borderBottom: scrolled ? '1px solid var(--border)' : 'none' }}
      >
        <div className="max-w-6xl mx-auto px-6 flex items-center justify-between">
          {/* Logo */}
          <a href="#" className="flex items-center gap-2"
            onClick={e => { e.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }); }}>
            <div style={{
              width: '32px', height: '32px', borderRadius: '8px',
              background: 'linear-gradient(135deg, var(--cyan), var(--violet))',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
            }}>
              <Code2 size={16} color="#fff" />
            </div>
            <span style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: '0.88rem', color: 'var(--cyan)', fontWeight: 600 }}>
              theanh<span style={{ color: 'var(--text-secondary)' }}>.dev</span>
            </span>
          </a>

          {/* Desktop nav */}
          <div className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => (
              <button
                key={link.href}
                onClick={() => handleNav(link.href)}
                style={{
                  position: 'relative', padding: '6px 12px',
                  fontFamily: 'DM Sans, sans-serif', fontSize: '0.84rem',
                  fontWeight: link.highlight ? 600 : 500,
                  color: link.highlight
                    ? 'var(--cyan)'
                    : active === link.href
                    ? 'var(--text-primary)'
                    : 'var(--text-secondary)',
                  background: link.highlight ? 'var(--cyan-dim)' : 'none',
                  border: link.highlight ? '1px solid var(--border)' : 'none',
                  borderRadius: '6px',
                  cursor: 'pointer',
                  transition: 'all 0.2s',
                  display: 'flex', alignItems: 'center', gap: '5px',
                }}
                onMouseEnter={e => { if (!link.highlight) e.currentTarget.style.color = 'var(--text-primary)'; }}
                onMouseLeave={e => { if (!link.highlight && active !== link.href) e.currentTarget.style.color = 'var(--text-secondary)'; }}
              >
                {link.highlight && <FileText size={13} />}
                {link.label}
              </button>
            ))}
          </div>

          {/* Right controls */}
          <div className="flex items-center gap-2">
            {/* Theme toggle — sun in light mode (click → go dark), moon in dark mode (click → go light) */}
            <button
              onClick={toggleTheme}
              title={isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
              style={{
                width: '38px', height: '38px', borderRadius: '50%',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                background: 'var(--bg-secondary)',
                border: '1px solid var(--border)',
                color: isDark ? '#facc15' : '#64748b',
                cursor: 'pointer',
                transition: 'all 0.3s',
                boxShadow: 'var(--shadow)',
              }}
              onMouseEnter={e => { e.currentTarget.style.transform = 'scale(1.12) rotate(15deg)'; }}
              onMouseLeave={e => { e.currentTarget.style.transform = 'scale(1) rotate(0deg)'; }}
            >
              {isDark ? <Sun size={17} /> : <Moon size={17} />}
            </button>

            <a
              href="#contact"
              onClick={e => { e.preventDefault(); document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' }); }}
              className="hidden md:flex items-center"
              style={{
                padding: '8px 18px',
                background: 'linear-gradient(135deg, var(--cyan), var(--violet))',
                borderRadius: '6px', color: '#fff', textDecoration: 'none',
                fontFamily: 'JetBrains Mono, monospace', fontSize: '0.78rem',
                fontWeight: 600, letterSpacing: '0.06em',
                boxShadow: '0 3px 12px rgba(2,132,199,0.28)',
                transition: 'all 0.3s',
              }}
              onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-1px)'; e.currentTarget.style.boxShadow = '0 6px 20px rgba(2,132,199,0.4)'; }}
              onMouseLeave={e => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = '0 3px 12px rgba(2,132,199,0.28)'; }}
            >
              Hire Me
            </a>

            {/* Mobile menu toggle */}
            <button
              className="md:hidden"
              style={{
                width: '38px', height: '38px', borderRadius: '8px',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                background: 'var(--bg-secondary)', border: '1px solid var(--border)',
                color: 'var(--text-primary)', cursor: 'pointer',
              }}
              onClick={() => setMenuOpen(o => !o)}
            >
              {menuOpen ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </div>
      </motion.nav>

      {/* Mobile menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.2 }}
            style={{
              position: 'fixed', top: '68px', left: '12px', right: '12px', zIndex: 40,
              background: 'var(--bg-secondary)', border: '1px solid var(--border)',
              borderRadius: '18px', boxShadow: 'var(--shadow-lg)', overflow: 'hidden',
            }}
          >
            <div style={{ padding: '12px' }}>
              {navLinks.map((link, i) => (
                <motion.button
                  key={link.href}
                  initial={{ opacity: 0, x: -16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.05 }}
                  onClick={() => handleNav(link.href)}
                  style={{
                    width: '100%', textAlign: 'left', padding: '11px 14px',
                    borderRadius: '10px', fontFamily: 'DM Sans, sans-serif',
                    fontSize: '0.92rem', fontWeight: link.highlight ? 600 : 500,
                    color: link.highlight ? 'var(--cyan)' : 'var(--text-primary)',
                    background: link.highlight ? 'var(--cyan-dim)' : 'transparent',
                    border: 'none', cursor: 'pointer', transition: 'background 0.2s',
                    display: 'flex', alignItems: 'center', gap: '8px',
                  }}
                >
                  {link.highlight && <FileText size={15} />}
                  {link.label}
                </motion.button>
              ))}
              <div style={{ borderTop: '1px solid var(--border)', marginTop: '8px', paddingTop: '8px' }}>
                <a
                  href="#contact"
                  onClick={() => { setMenuOpen(false); document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' }); }}
                  style={{
                    display: 'block', textAlign: 'center', padding: '12px',
                    borderRadius: '10px', textDecoration: 'none',
                    background: 'linear-gradient(135deg, var(--cyan), var(--violet))',
                    color: '#fff', fontFamily: 'JetBrains Mono, monospace',
                    fontSize: '0.84rem', fontWeight: 600,
                  }}
                >
                  Hire Me
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
