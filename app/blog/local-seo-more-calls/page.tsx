import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

export const metadata = {
  title: 'Local SEO: How to Get More Calls from Google — Muhammad Sanaullah',
  description:
    'When someone near you searches for what you sell, Google shows local businesses first. A simple guide to local SEO and getting more calls from Google.',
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
          <span className="section-tag">Local SEO Guide</span>
          <h1 style={{ fontSize: 'clamp(2rem, 4vw, 3rem)', fontWeight: 900, lineHeight: 1.15, marginTop: '1rem' }}>
            Local SEO: How to Get More Calls from Google
          </h1>
          <p style={{ color: 'var(--muted)', fontSize: '0.9rem', marginTop: '1rem' }}>
            26 November 2026 · 4 min read · By Muhammad Sanaullah
          </p>
          <img
            src="https://images.unsplash.com/photo-1524661135-423995f22d0b?auto=format&fit=crop&w=1200&q=80"
            alt="Map with location pins showing local businesses"
            style={{ width: '100%', borderRadius: 20, marginTop: '2rem', border: '1px solid var(--border)' }}
          />

          <div style={{ color: 'var(--muted)', fontSize: '1rem', lineHeight: 1.9, marginTop: '2rem' }}>
            <p>
              Local SEO is SEO for businesses that serve customers in one area — a city, a town,
              or a neighbourhood. When someone near you searches &ldquo;plumber near me&rdquo; or
              &ldquo;best dentist in Multan&rdquo;, Google shows a map with three local businesses
              at the top. Those three get most of the calls.
            </p>
            <h2 style={{ color: 'var(--text)', fontSize: '1.4rem', fontWeight: 800, marginTop: '2rem' }}>
              Start with your Google Business Profile
            </h2>
            <p style={{ marginTop: '1rem' }}>
              Your Google Business Profile is the free listing that shows your business on Google
              Maps and in local search. Fill it in completely: correct name, address, phone number,
              hours, services, and real photos. A complete profile ranks higher than an empty one.
              And keep your name, address, and phone number exactly the same everywhere on the
              internet — Google trusts businesses that are consistent.
            </p>
            <h2 style={{ color: 'var(--text)', fontSize: '1.4rem', fontWeight: 800, marginTop: '2rem' }}>
              Reviews bring calls
            </h2>
            <p style={{ marginTop: '1rem' }}>
              Reviews are one of the strongest local ranking signals. A business with many good,
              recent reviews shows up higher — and people trust it more. Ask happy customers to
              leave a review, and reply to every review you get, good or bad. It shows Google
              and customers that your business is active and cares.
            </p>
            <h2 style={{ color: 'var(--text)', fontSize: '1.4rem', fontWeight: 800, marginTop: '2rem' }}>
              Local pages and local links
            </h2>
            <p style={{ marginTop: '1rem' }}>
              Create pages on your website for the services you offer in each area you serve, and
              write about them in a natural way — &ldquo;SEO services in Multan&rdquo;, not just
              &ldquo;SEO services&rdquo;. Get listed in local directories and earn links from other
              local websites. That tells Google you are a real, trusted business in that place.
            </p>
            <p style={{ marginTop: '1.25rem' }}>
              Local SEO takes a few months, but the result is simple: more calls from people near
              you, right when they need you. If you want your business to show up on Google Maps
              and get more local customers,{' '}
              <a href="/appointment" style={{ color: 'var(--accent)', fontWeight: 700 }}>
                book a free consultation
              </a>{' '}
              and let&apos;s talk about your business.
            </p>
          </div>
        </div>
      </article>
      <Footer />
    </main>
  );
}
