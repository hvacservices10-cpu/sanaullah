'use client';

const experiences = [
  {
    period: 'Aug 2022 — Present',
    company: 'CEO, Experts Makers It Solutions',
    badge: 'Multan, Pakistan',
    badgeColor: '#d8fe00',
    description:
      'I lead SEO and WordPress projects for clients in Pakistan and abroad — on-page and off-page SEO, local SEO, guest posting and backlink building, WordPress development, and content strategy — focused on measurable growth: more visibility, traffic, and leads.',
  },
  {
    period: 'Mar 2021 — Jul 2026',
    company: 'SEO Specialist, Experts Makers It Solutions',
    badge: 'Multan, Pakistan',
    badgeColor: '#6ee7b7',
    description:
      'Built and maintained client websites, ran Local SEO campaigns to improve Google Maps and local rankings, wrote SEO content, set up WordPress with Yoast and Rank Math, managed Facebook, Instagram and Google Ads campaigns, analyzed performance with Google Analytics and Search Console, built quality backlinks and fixed technical SEO issues.',
  },
  {
    period: 'Ongoing',
    company: 'SEO & WordPress Trainer, APWA',
    badge: 'Trainer',
    badgeColor: '#0a66c2',
    description:
      'I teach SEO and WordPress — helping students learn real, practical skills they can use to get clients and grow online.',
  },
];

export default function About() {
  return (
    <section id="about" style={{ position: 'relative', overflow: 'hidden' }}>
      {/* Subtle gradient background */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background: 'linear-gradient(180deg, transparent, rgba(216,254,0,0.02), transparent)',
          pointerEvents: 'none',
        }}
      />
      <div className="container" style={{ position: 'relative', zIndex: 1 }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '4rem', alignItems: 'start' }}>
          {/* Left: Bio */}
          <div>
            <span className="section-tag">About Me</span>
            <h2
              style={{
                fontSize: 'clamp(1.8rem, 3vw, 2.8rem)',
                fontWeight: 900,
                marginBottom: '1.5rem',
                lineHeight: 1.15,
              }}
            >
              I help businesses
              <br />
              get found on Google
            </h2>
            <p style={{ color: 'var(--muted)', lineHeight: 1.8, fontSize: '1rem', marginBottom: '1.5rem' }}>
              I am an SEO Expert and CEO of Experts Makers It Solutions in Multan, Pakistan.
              For 5+ years I have helped businesses grow with SEO, WordPress and Local SEO —
              more visibility on Google, more calls, more customers.
            </p>
            <p style={{ color: 'var(--muted)', lineHeight: 1.8, fontSize: '0.95rem', marginBottom: '1.5rem' }}>
              Based in Multan, Punjab, Pakistan · Working with clients worldwide
            </p>

            {/* Contact info cards */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', marginTop: '2rem' }}>
              {[
                { icon: '📱', label: 'WhatsApp', value: '+92 341 3882028', href: 'https://wa.me/923413882028' },
                { icon: '✉️', label: 'Email', value: 'imdadpg@gmail.com', href: 'mailto:imdadpg@gmail.com' },
              ].map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '1rem',
                    background: 'var(--card)',
                    border: '1px solid var(--border)',
                    borderRadius: 14,
                    padding: '1rem 1.2rem',
                    transition: 'all 0.25s',
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.borderColor = 'rgba(216,254,0,0.3)';
                    e.currentTarget.style.transform = 'translateX(4px)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.borderColor = 'var(--border)';
                    e.currentTarget.style.transform = 'translateX(0)';
                  }}
                >
                  <span style={{ fontSize: '1.3rem' }}>{item.icon}</span>
                  <div>
                    <div style={{ fontSize: '0.75rem', color: 'var(--muted)', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.08em' }}>{item.label}</div>
                    <div style={{ fontSize: '0.95rem', color: 'var(--text)', fontWeight: 600 }}>{item.value}</div>
                  </div>
                </a>
              ))}
            </div>

            {/* Social Icons */}
            <div style={{ display: 'flex', gap: '0.7rem', marginTop: '2rem', flexWrap: 'wrap' }}>
              {[
                { label: 'LinkedIn', href: 'https://www.linkedin.com/in/muhammadsanaullah02', icon: 'in' },
                { label: 'Fiverr', href: 'https://www.fiverr.com/s/DB86WNV', icon: 'F' },
                { label: 'Upwork', href: 'https://www.upwork.com/freelancers/~01a8ce11673df96a83?mp_source=share', icon: 'U' },
                { label: 'Kwork', href: 'https://kwork.com/user/msanaullahseo', icon: 'Kw' },
              ].map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  title={s.label}
                  style={{
                    width: 40,
                    height: 40,
                    borderRadius: 10,
                    background: 'var(--card)',
                    border: '1px solid var(--border)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: '0.75rem',
                    fontWeight: 800,
                    color: 'var(--muted)',
                    transition: 'all 0.2s',
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.background = 'var(--accent)';
                    e.currentTarget.style.color = '#0c0f14';
                    e.currentTarget.style.borderColor = 'transparent';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.background = 'var(--card)';
                    e.currentTarget.style.color = 'var(--muted)';
                    e.currentTarget.style.borderColor = 'var(--border)';
                  }}
                >
                  {s.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Right: Experience Timeline */}
          <div>
            <span className="section-tag">Experience</span>
            <h2 style={{ fontSize: 'clamp(1.5rem, 2.5vw, 2.2rem)', fontWeight: 900, marginBottom: '2rem' }}>
              Work Experience
            </h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
              {experiences.map((exp) => (
                <div
                  key={exp.company}
                  style={{
                    background: 'var(--card)',
                    border: '1px solid var(--border)',
                    borderRadius: 18,
                    padding: '1.5rem',
                    position: 'relative',
                    overflow: 'hidden',
                    transition: 'border-color 0.3s, transform 0.3s',
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.borderColor = 'rgba(216,254,0,0.25)';
                    e.currentTarget.style.transform = 'translateY(-3px)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.borderColor = 'var(--border)';
                    e.currentTarget.style.transform = 'translateY(0)';
                  }}
                >
                  {/* Accent top bar */}
                  <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 3, background: 'linear-gradient(90deg, var(--accent), transparent)' }} />
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.75rem', flexWrap: 'wrap', gap: '0.5rem' }}>
                    <h3 style={{ fontSize: '1.2rem', fontWeight: 800 }}>{exp.company}</h3>
                    <span
                      style={{
                        fontSize: '0.72rem',
                        fontWeight: 700,
                        color: exp.badgeColor,
                        background: `${exp.badgeColor}15`,
                        padding: '0.25rem 0.7rem',
                        borderRadius: 999,
                        border: `1px solid ${exp.badgeColor}30`,
                      }}
                    >
                      {exp.badge}
                    </span>
                  </div>
                  <p style={{ fontSize: '0.8rem', color: 'var(--accent)', fontWeight: 600, marginBottom: '0.75rem' }}>
                    {exp.period}
                  </p>
                  <p style={{ color: 'var(--muted)', fontSize: '0.9rem', lineHeight: 1.7 }}>{exp.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
