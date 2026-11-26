import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

export const metadata = {
  title: 'What Is SEO and Why Your Business Needs It — Muhammad Sanaullah',
  description:
    'SEO means showing your website on Google when people search for what you sell. A simple guide to how SEO works and why it brings customers every day.',
};

export default function BlogPost() {
  return (
    <main>
      <Navbar />
      <article style={{ paddingTop: 120, paddingBottom: 60 }}>
        <div className="container" style={{ maxWidth: 780 }}>
          <a href="/#blog" style={{ display: 'inline-block', color: 'var(--muted)', marginBottom: '1.5rem', textDecoration: 'none' }}>
            ← Back to Blog
          </a>
          <span className="section-tag">SEO Guide</span>
          <h1 style={{ fontSize: 'clamp(2rem, 4vw, 3rem)', fontWeight: 900, lineHeight: 1.15, marginTop: '1rem' }}>
            What Is SEO and Why Your Business Needs It
          </h1>
          <p style={{ color: 'var(--muted)', fontSize: '0.9rem', marginTop: '1rem' }}>
            26 November 2026 · 4 min read · By Muhammad Sanaullah
          </p>
          <img
            src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=80"
            alt="Laptop showing website analytics and growth charts"
            style={{ width: '100%', borderRadius: 20, marginTop: '2rem', border: '1px solid var(--border)' }}
          />

          <div style={{ color: 'var(--muted)', fontSize: '1rem', lineHeight: 1.9, marginTop: '2rem' }}>
            <p>
              SEO stands for Search Engine Optimization. In simple words, it means making your
              website show up on Google when people search for what you sell.
            </p>
            <p style={{ marginTop: '1.25rem' }}>
              Think about it this way: when someone needs a plumber, a lawyer, or a shop near
              them, they do not open a phone book anymore. They open Google and type what they
              need. If your business is on the first page, they call you. If it is on page 5,
              they never even see you.
            </p>
            <h2 style={{ color: 'var(--text)', fontSize: '1.4rem', fontWeight: 800, marginTop: '2rem' }}>
              How does SEO work?
            </h2>
            <p style={{ marginTop: '1rem' }}>
              Google looks at hundreds of things, but three matter most. First, your website
              must be fast and easy to use on mobile. Second, your pages must answer the exact
              questions people search for, with the right words in the right places. Third,
              other good websites must link to yours — Google treats links like votes of trust.
            </p>
            <h2 style={{ color: 'var(--text)', fontSize: '1.4rem', fontWeight: 800, marginTop: '2rem' }}>
              Why does it matter for your business?
            </h2>
            <p style={{ marginTop: '1rem' }}>
              Ads stop working the day you stop paying. SEO keeps working. A page that ranks
              on Google brings visitors every day, for months and years, without paying for
              every click. That is why businesses that invest in SEO get more calls, more
              customers, and more growth over time.
            </p>
            <p style={{ marginTop: '1.25rem' }}>
              SEO is not a one-time job. Google changes, competitors improve, and your website
              needs regular work — new content, technical fixes, and good backlinks. But the
              result is worth it: real customers finding you at the exact moment they need you.
            </p>
            <p style={{ marginTop: '1.25rem' }}>
              If you want your business to show up on Google and get more calls,{' '}
              <a href="/appointment" style={{ color: 'var(--accent)', fontWeight: 700 }}>
                book a free consultation
              </a>{' '}
              and let&apos;s talk about your website.
            </p>
          </div>
        </div>
      </article>
      <Footer />
    </main>
  );
}
