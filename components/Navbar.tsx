'use client';
import { useState, useEffect } from 'react';
import LightBeamButton from './LightBeamButton';

const navLinks = [
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Works', href: '#portfolio' },
  { label: 'Blog', href: '#blog' },
  { label: 'Contact', href: '#contact' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        zIndex: 1000,
        padding: '0 clamp(16px, 4vw, 48px)',
        transition: 'all 0.3s ease',
        background: scrolled
          ? 'rgba(12,15,20,0.92)'
          : 'transparent',
        backdropFilter: scrolled ? 'blur(16px)' : 'none',
        borderBottom: scrolled ? '1px solid rgba(34,39,54,0.6)' : 'none',
      }}
    >
      <nav
        style={{
          maxWidth: 1200,
          margin: '0 auto',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          height: 72,
        }}
      >
        {/* Logo */}
        <a href="#" style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <span
            style={{
              width: 38,
              height: 38,
              borderRadius: 10,
              background: 'var(--accent)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontWeight: 900,
              fontSize: '1rem',
              color: '#0c0f14',
              letterSpacing: '-0.04em',
            }}
          >
            MS
          </span>
          <span style={{ fontWeight: 700, fontSize: '1.05rem', letterSpacing: '-0.02em' }}>
            SanaUllah<span style={{ color: 'var(--accent)' }}>.</span>
          </span>
        </a>

        {/* Desktop Nav */}
        <ul
          style={{
            display: 'flex',
            listStyle: 'none',
            gap: '2.2rem',
            alignItems: 'center',
          }}
          className="desktop-nav"
        >
          {navLinks.map((l) => (
            <li key={l.label}>
              <a
                href={l.href}
                style={{
                  fontSize: '0.9rem',
                  fontWeight: 500,
                  color: 'var(--muted)',
                  transition: 'color 0.2s',
                  letterSpacing: '0.01em',
                }}
                onMouseEnter={(e) => (e.currentTarget.style.color = 'var(--text)')}
                onMouseLeave={(e) => (e.currentTarget.style.color = 'var(--muted)')}
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        {/* CTA Button */}
        <LightBeamButton
          href="https://calendly.com/hello-sajjadalam/30min"
          target="_blank"
          rel="noopener noreferrer"
          size="sm"
          className="desktop-nav"
        >
          Book a Call
        </LightBeamButton>

        {/* Hamburger */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="mobile-hamburger"
          style={{
            background: 'transparent',
            border: '1px solid var(--border)',
            borderRadius: 8,
            padding: '0.4rem 0.6rem',
            cursor: 'pointer',
            display: 'none',
            flexDirection: 'column',
            gap: 5,
          }}
          aria-label="Toggle menu"
        >
          {[0, 1, 2].map((i) => (
            <span
              key={i}
              style={{
                display: 'block',
                width: 22,
                height: 2,
                background: 'var(--text)',
                borderRadius: 2,
                transition: 'all 0.3s',
              }}
            />
          ))}
        </button>
      </nav>

      {/* Mobile Menu */}
      {menuOpen && (
        <div
          style={{
            background: 'rgba(12,15,20,0.98)',
            backdropFilter: 'blur(20px)',
            borderTop: '1px solid var(--border)',
            padding: '1.5rem clamp(16px,4vw,48px)',
          }}
        >
          <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '1.2rem' }}>
            {navLinks.map((l) => (
              <li key={l.label}>
                <a
                  href={l.href}
                  onClick={() => setMenuOpen(false)}
                  style={{ fontSize: '1rem', fontWeight: 500, color: 'var(--text)' }}
                >
                  {l.label}
                </a>
              </li>
            ))}
            <li>
              <LightBeamButton
                href="https://calendly.com/hello-sajjadalam/30min"
                target="_blank"
                rel="noopener noreferrer"
                size="sm"
              >
                Book a Call
              </LightBeamButton>
            </li>
          </ul>
        </div>
      )}

      <style>{`
        @media (max-width: 768px) {
          .desktop-nav { display: none !important; }
          .mobile-hamburger { display: flex !important; }
        }
      `}</style>
    </header>
  );
}
