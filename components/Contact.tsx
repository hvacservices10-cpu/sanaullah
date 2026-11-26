'use client';

import LightBeamButton from './LightBeamButton';

export default function Contact() {
  return (
    <section
      id="contact"
      style={{
        position: 'relative',
        background: 'linear-gradient(0deg, rgba(216,254,0,0.03) 0%, transparent 100%)',
        borderTop: '1px solid var(--border)',
      }}
    >
      <div className="container" style={{ maxWidth: 800 }}>
        <div style={{ textAlign: 'center' }}>
          <span className="section-tag">Contact Me</span>
          <h2
            style={{
              fontSize: 'clamp(2rem, 5vw, 3.5rem)',
              fontWeight: 900,
              lineHeight: 1.1,
              marginBottom: '1.5rem',
              textTransform: 'uppercase',
            }}
          >
            Let's Build Something <br />
            <span style={{ color: 'var(--accent)' }}>Great Together</span>
          </h2>
          <p style={{ color: 'var(--muted)', fontSize: '1.1rem', lineHeight: 1.8, marginBottom: '3rem' }}>
            Whether you need a modern website, SEO services, or complete digital marketing solutions,
            I'm here to help bring your ideas to life. Let's connect and discuss how I can add value
            to your business.
          </p>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', alignItems: 'center' }}>
            {/* Primary Action */}
            <LightBeamButton
              href="/appointment"
              size="lg"
            >
              Book Free Consultation →
            </LightBeamButton>

            {/* Direct Contact options */}
            <div style={{ display: 'flex', gap: '1rem', marginTop: '1.5rem', flexWrap: 'wrap', justifyContent: 'center' }}>
              <a
                href="https://wa.me/923035759620"
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.6rem',
                  padding: '0.8rem 1.5rem',
                  background: 'var(--card)',
                  border: '1px solid var(--border)',
                  borderRadius: 999,
                  color: 'var(--text)',
                  fontWeight: 600,
                  transition: 'all 0.2s',
                }}
                onMouseEnter={(e) => { e.currentTarget.style.borderColor = 'var(--accent)'; }}
                onMouseLeave={(e) => { e.currentTarget.style.borderColor = 'var(--border)'; }}
              >
                📱 WhatsApp
              </a>
              <a
                href="mailto:imdadpg@gmail.com"
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.6rem',
                  padding: '0.8rem 1.5rem',
                  background: 'var(--card)',
                  border: '1px solid var(--border)',
                  borderRadius: 999,
                  color: 'var(--text)',
                  fontWeight: 600,
                  transition: 'all 0.2s',
                }}
                onMouseEnter={(e) => { e.currentTarget.style.borderColor = 'var(--accent)'; }}
                onMouseLeave={(e) => { e.currentTarget.style.borderColor = 'var(--border)'; }}
              >
                ✉️ Email Me
              </a>
            </div>

            {/* Direct contact details — phone numbers and Gmail in plain sight */}
            <div style={{ marginTop: '2.5rem', display: 'flex', flexDirection: 'column', gap: '0.6rem', alignItems: 'center' }}>
              <a href="tel:+923035759620" style={{ fontSize: '1rem', color: 'var(--text)', fontWeight: 700, textDecoration: 'none' }}>
                📞 +92 303 5759620 (WhatsApp)
              </a>
              <a href="tel:+923413882028" style={{ fontSize: '1rem', color: 'var(--text)', fontWeight: 700, textDecoration: 'none' }}>
                📞 +92 341 3882028
              </a>
              <a href="mailto:imdadpg@gmail.com" style={{ fontSize: '1rem', color: 'var(--accent)', fontWeight: 700, textDecoration: 'none' }}>
                ✉️ imdadpg@gmail.com
              </a>
              <span style={{ fontSize: '0.85rem', color: 'var(--muted)', marginTop: '0.25rem' }}>
                Multan, Punjab, Pakistan
              </span>
            </div>

            {/* All social profiles in one place */}
            <div style={{ marginTop: '2rem', display: 'flex', gap: '0.75rem', flexWrap: 'wrap', justifyContent: 'center' }}>
              {[
                { label: 'LinkedIn', href: 'https://www.linkedin.com/in/muhammadsanaullah02' },
                { label: 'Fiverr', href: 'https://www.fiverr.com/s/DB86WNV' },
                { label: 'Upwork', href: 'https://www.upwork.com/freelancers/~01a8ce11673df96a83' },
                { label: 'Kwork', href: 'https://kwork.com/user/msanaullahseo' },
                { label: 'Facebook', href: 'https://www.facebook.com/expertsmakers' },
                { label: 'WhatsApp', href: 'https://wa.me/923035759620' },
              ].map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    padding: '0.6rem 1.2rem',
                    background: 'var(--card)',
                    border: '1px solid var(--border)',
                    borderRadius: 999,
                    color: 'var(--text)',
                    fontSize: '0.85rem',
                    fontWeight: 600,
                    textDecoration: 'none',
                    transition: 'all 0.2s',
                  }}
                  onMouseEnter={(e) => { e.currentTarget.style.borderColor = 'var(--accent)'; }}
                  onMouseLeave={(e) => { e.currentTarget.style.borderColor = 'var(--border)'; }}
                >
                  {s.label}
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
