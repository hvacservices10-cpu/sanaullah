'use client';
import { useState } from 'react';

const allProjects = [
  {
    title: "A+ Computer Services – One-Day WordPress Redesign for Onsite IT & Digital Marketing",
    category: 'Website Design',
    filter: 'website-design',
    img: 'https://sajjadalam.dev/wp-content/uploads/2026/03/Macbook-Air-aplusonsite.org_-1024x588.png',
    href: 'https://sajjadalam.dev/portfolio/a-computer-services-one-day-wordpress-redesign-for-onsite-it-digital-marketing/',
  },
  {
    title: "Siddrol.com – UAE Premium Lubricants Website with Product Catalog & Distributor Portal",
    category: '',
    filter: 'all',
    img: 'https://sajjadalam.dev/wp-content/uploads/2026/03/Macbook-Air-siddrol.com_-1024x599.png',
    href: 'https://sajjadalam.dev/portfolio/siddrol-com-uae-premium-lubricants-website-with-product-catalog-distributor-portal/',
  },
  {
    title: "Orthocarve.de – Custom WooCommerce Platform for Orthopedic Milling Models",
    category: 'Website Design',
    filter: 'website-design',
    img: 'https://sajjadalam.dev/wp-content/uploads/2026/03/Macbook-Air-orthocarve.de_-1024x599.png',
    href: 'https://sajjadalam.dev/portfolio/orthocarve-de-custom-woocommerce-platform-for-orthopedic-milling-models/',
  },
  {
    title: "LoomGraphic – Custom Single-Seller Graphic Design Marketplace | WordPress Development",
    category: 'Website Design',
    filter: 'website-design',
    img: 'https://sajjadalam.dev/wp-content/uploads/2026/03/Macbook-Air-loomgraphic.com_-1024x599.png',
    href: 'https://sajjadalam.dev/portfolio/loomgraphic-custom-single-seller-graphic-design-marketplace-wordpress-development/',
  },
  {
    title: "Automarx Inc – 45-Year Auto Shop Website Redesign & Launch",
    category: 'Website Design',
    filter: 'website-design',
    img: 'https://sajjadalam.dev/wp-content/uploads/2026/03/Macbook-Air-lightcyan-dragonfly-455563.hostingersite.com_-1024x588.png',
    href: 'https://sajjadalam.dev/portfolio/automarx-inc-45-year-auto-shop-website-redesign-launch/',
  },
  {
    title: "Jammins Events – From Wix to WordPress: Full Event Site + Stripe Ticketing in 2 Weeks",
    category: 'Website Design',
    filter: 'website-design',
    img: 'https://sajjadalam.dev/wp-content/uploads/2025/11/Screenshot-2025-11-23-at-11.45.14-AM-1024x569.png',
    href: 'https://sajjadalam.dev/portfolio/jammins-events-from-wix-to-wordpress-full-event-site-stripe-ticketing-in-2-weeks/',
  },
];

const filters = ['All', 'Website Design', 'Logo Design', 'Video Editing'];

export default function Portfolio() {
  const [active, setActive] = useState('All');

  const shown = active === 'All'
    ? allProjects
    : allProjects.filter((p) => p.category === active);

  return (
    <section id="portfolio">
      <div className="container">
        {/* Header */}
        <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', flexWrap: 'wrap', gap: '1.5rem', marginBottom: '3rem' }}>
          <div>
            <span className="section-tag">Works</span>
            <h2 style={{ fontSize: 'clamp(2rem, 4vw, 3rem)', fontWeight: 900 }}>Featured Projects</h2>
          </div>
          {/* Filter */}
          <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
            {filters.map((f) => (
              <button
                key={f}
                onClick={() => setActive(f)}
                style={{
                  padding: '0.5rem 1.1rem',
                  borderRadius: 999,
                  border: `1px solid ${active === f ? 'var(--accent)' : 'var(--border)'}`,
                  background: active === f ? 'rgba(216,254,0,0.1)' : 'transparent',
                  color: active === f ? 'var(--accent)' : 'var(--muted)',
                  fontWeight: active === f ? 700 : 400,
                  fontSize: '0.82rem',
                  cursor: 'pointer',
                  transition: 'all 0.2s',
                }}
              >
                {f}
              </button>
            ))}
          </div>
        </div>

        {/* Grid */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))',
            gap: '1.5rem',
          }}
        >
          {shown.map((p) => (
            <a
              key={p.title}
              href={p.href}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                display: 'block',
                background: 'var(--card)',
                border: '1px solid var(--border)',
                borderRadius: 20,
                overflow: 'hidden',
                transition: 'all 0.3s',
                textDecoration: 'none',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = 'rgba(216,254,0,0.3)';
                e.currentTarget.style.transform = 'translateY(-6px)';
                e.currentTarget.style.boxShadow = '0 24px 60px rgba(0,0,0,0.4)';
                const overlay = e.currentTarget.querySelector('.proj-overlay') as HTMLElement;
                if (overlay) overlay.style.opacity = '1';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = 'var(--border)';
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.boxShadow = 'none';
                const overlay = e.currentTarget.querySelector('.proj-overlay') as HTMLElement;
                if (overlay) overlay.style.opacity = '0';
              }}
            >
              {/* Image */}
              <div style={{ position: 'relative', paddingBottom: '57%', overflow: 'hidden' }}>
                <img
                  src={p.img}
                  alt={p.title}
                  style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.4s' }}
                />
                <div
                  className="proj-overlay"
                  style={{
                    position: 'absolute',
                    inset: 0,
                    background: 'rgba(12,15,20,0.7)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    opacity: 0,
                    transition: 'opacity 0.3s',
                  }}
                >
                  <span style={{ background: 'var(--accent)', color: '#0c0f14', padding: '0.6rem 1.4rem', borderRadius: 999, fontWeight: 800, fontSize: '0.85rem' }}>
                    View Case Study →
                  </span>
                </div>
              </div>

              {/* Content */}
              <div style={{ padding: '1.25rem 1.5rem 1.5rem' }}>
                {p.category && (
                  <span style={{ fontSize: '0.72rem', color: 'var(--accent)', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em' }}>
                    {p.category}
                  </span>
                )}
                <h4 style={{ fontSize: '0.95rem', fontWeight: 700, marginTop: '0.4rem', lineHeight: 1.4, color: 'var(--text)' }}>
                  {p.title}
                </h4>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
