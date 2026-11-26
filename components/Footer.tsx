'use client';

export default function Footer() {
  const currentYear = new Date().getFullYear();
  return (
    <footer
      style={{
        background: '#0c0f14',
        borderTop: '1px solid var(--border)',
        padding: '3rem 0',
      }}
    >
      <div className="container">
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: '1.5rem',
          }}
        >
          {/* Logo */}
          <a href="#" style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <span
              style={{
                width: 32,
                height: 32,
                borderRadius: 8,
                background: 'var(--accent)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontWeight: 900,
                fontSize: '0.9rem',
                color: '#0c0f14',
              }}
            >
              MS
            </span>
            <span style={{ fontWeight: 700, fontSize: '1.1rem' }}>
              SanaUllah<span style={{ color: 'var(--accent)' }}>.</span>
            </span>
          </a>

          {/* Copyright */}
          <p style={{ color: 'var(--muted)', fontSize: '0.9rem', textAlign: 'center' }}>
            &copy; {currentYear} Muhammad SanaUllah. All rights reserved. Designed & Built with passion.
          </p>
          <p style={{ color: 'var(--muted)', fontSize: '0.85rem', textAlign: 'center' }}>
            CEO, Experts Makers It Solutions · Multan, Pakistan
          </p>

          {/* Mini Nav */}
          <div style={{ display: 'flex', gap: '1.5rem', flexWrap: 'wrap', justifyContent: 'center' }}>
            <a href="#about" style={{ fontSize: '0.85rem', color: 'var(--muted)' }}>About</a>
            <a href="#services" style={{ fontSize: '0.85rem', color: 'var(--muted)' }}>Services</a>
            <a href="#portfolio" style={{ fontSize: '0.85rem', color: 'var(--muted)' }}>Portfolio</a>
            <a href="#blog" style={{ fontSize: '0.85rem', color: 'var(--muted)' }}>Blog</a>
            <a href="#contact" style={{ fontSize: '0.85rem', color: 'var(--muted)' }}>Contact</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
