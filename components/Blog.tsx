'use client';

const posts = [
  {
    title: 'Where to Find Best Theme for WordPress Website in 2025 (Expert Guide)',
    category: 'Website • WordPress',
    link: 'https://sajjadalam.dev/where-to-find-best-theme-for-wordpress/',
    img: 'https://sajjadalam.dev/wp-content/uploads/2025/09/Where-to-Find-Best-Theme-for-WordPress-Website-in-2025--600x400.png',
  },
  {
    title: 'Elementor Widget Keeps Loading? 7 Proven Fixes, Rollbacks & Hosting Tweaks',
    category: 'WordPress',
    link: 'https://sajjadalam.dev/fix-elementor-widget-keeps-loading/',
    img: 'https://sajjadalam.dev/wp-content/uploads/2025/09/Fix-Elementor-Widget-Keeps-Loading-600x400.png',
  },
  {
    title: 'Is WordPress Premium Plan Worth It? (No – Choose WordPress.org Instead)',
    category: 'WordPress • Hosting • Website',
    link: 'https://sajjadalam.dev/is-wordpress-premium-plan-worth-it/',
    img: 'https://sajjadalam.dev/wp-content/uploads/2025/09/Is-WordPress-Premium-Plan-Worth-It-600x400.png',
  },
  {
    title: 'From Confusion to Clarity: Supporting a Client Through WordPress Setup on Hostinger',
    category: 'Freelance Challenge',
    link: 'https://sajjadalam.dev/from-confusion-to-clarity-supporting-a-client-through-wordpress-setup-on-hostinger/',
    img: 'https://sajjadalam.dev/wp-content/uploads/2025/08/Freelance-Challenge-600x400.png',
  },
];

export default function Blog() {
  return (
    <section id="blog" style={{ position: 'relative', overflow: 'hidden' }}>
      {/* Decorative gradient */}
      <div
        style={{
          position: 'absolute',
          top: -200,
          left: '10%',
          width: 600,
          height: 600,
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(110,231,183,0.03) 0%, transparent 70%)',
          pointerEvents: 'none',
        }}
      />

      <div className="container" style={{ position: 'relative', zIndex: 1 }}>
        {/* Header */}
        <div style={{ marginBottom: '3.5rem' }}>
          <span className="section-tag">Latest Posts</span>
          <h2 style={{ fontSize: 'clamp(2rem, 4vw, 3rem)', fontWeight: 900, maxWidth: 600 }}>
            Explore Recent Insights and articles
          </h2>
        </div>

        {/* Grid */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
            gap: '1.5rem',
          }}
        >
          {posts.map((post) => (
            <a
              key={post.title}
              href={post.link}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                display: 'flex',
                flexDirection: 'column',
                background: 'var(--card)',
                border: '1px solid var(--border)',
                borderRadius: 20,
                overflow: 'hidden',
                transition: 'all 0.3s',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = 'rgba(110,231,183,0.3)';
                e.currentTarget.style.transform = 'translateY(-4px)';
                e.currentTarget.style.boxShadow = '0 20px 40px rgba(0,0,0,0.2)';
                const img = e.currentTarget.querySelector('img');
                if (img) img.style.transform = 'scale(1.05)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = 'var(--border)';
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.boxShadow = 'none';
                const img = e.currentTarget.querySelector('img');
                if (img) img.style.transform = 'scale(1)';
              }}
            >
              {/* Image */}
              <div style={{ position: 'relative', paddingBottom: '60%', overflow: 'hidden', background: 'var(--bg)' }}>
                <img
                  src={post.img}
                  alt={post.title}
                  style={{
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                    transition: 'transform 0.5s',
                  }}
                />
              </div>

              {/* Content */}
              <div style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', flex: 1 }}>
                <span
                  style={{
                    fontSize: '0.75rem',
                    color: '#6ee7b7',
                    fontWeight: 700,
                    textTransform: 'uppercase',
                    letterSpacing: '0.08em',
                    marginBottom: '0.8rem',
                  }}
                >
                  {post.category}
                </span>
                <h3
                  style={{
                    fontSize: '1.15rem',
                    fontWeight: 800,
                    lineHeight: 1.4,
                    marginBottom: '1.5rem',
                  }}
                >
                  {post.title}
                </h3>
                
                {/* Button-like link */}
                <div style={{ marginTop: 'auto', display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--text)', fontWeight: 700, fontSize: '0.9rem' }}>
                  <span style={{ paddingBottom: 2, borderBottom: '1px solid var(--border)' }}>Read More</span>
                  <span style={{ color: 'var(--accent)' }}>→</span>
                </div>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
