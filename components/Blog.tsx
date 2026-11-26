'use client';

export default function Blog() {
  return (
    <section id="blog">
      <div className="container">
        {/* Header */}
        <div style={{ marginBottom: '3rem' }}>
          <span className="section-tag">Blog</span>
          <h2 style={{ fontSize: 'clamp(2rem, 4vw, 3rem)', fontWeight: 900 }}>SEO &amp; WordPress Blog</h2>
          <p style={{ color: 'var(--muted)', fontSize: '0.95rem', lineHeight: 1.7, marginTop: '1rem', maxWidth: 640 }}>
            Simple, practical guides about SEO, Local SEO and WordPress — written from real client work. Read them all right here on this page.
          </p>
        </div>

        {/* Article 1 — What Is SEO */}
        <article id="blog-what-is-seo" style={{ maxWidth: 780, margin: '0 auto 4rem', paddingBottom: '3rem', borderBottom: '1px solid var(--border)' }}>
          <span className="section-tag">SEO Guide</span>
          <h3 style={{ fontSize: 'clamp(1.6rem, 3vw, 2.2rem)', fontWeight: 900, lineHeight: 1.2, marginTop: '1rem' }}>
            What Is SEO and Why Your Business Needs It
          </h3>
          <p style={{ color: 'var(--muted)', fontSize: '0.9rem', marginTop: '0.75rem' }}>
            26 November 2026 · 4 min read · By Muhammad Sanaullah
          </p>
          <img
            src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=80"
            alt="Laptop showing website analytics and growth charts"
            style={{ width: '100%', borderRadius: 20, marginTop: '1.5rem', border: '1px solid var(--border)' }}
          />
          <div style={{ color: 'var(--muted)', fontSize: '1rem', lineHeight: 1.9, marginTop: '1.5rem' }}>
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
            <h4 style={{ color: 'var(--text)', fontSize: '1.3rem', fontWeight: 800, marginTop: '1.75rem' }}>
              How does SEO work?
            </h4>
            <p style={{ marginTop: '1rem' }}>
              Google looks at hundreds of things, but three matter most. First, your website
              must be fast and easy to use on mobile. Second, your pages must answer the exact
              questions people search for, with the right words in the right places. Third,
              other good websites must link to yours — Google treats links like votes of trust.
            </p>
            <h4 style={{ color: 'var(--text)', fontSize: '1.3rem', fontWeight: 800, marginTop: '1.75rem' }}>
              Why does it matter for your business?
            </h4>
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
        </article>

        {/* Article 2 — Local SEO */}
        <article id="blog-local-seo-more-calls" style={{ maxWidth: 780, margin: '0 auto 4rem', paddingBottom: '3rem', borderBottom: '1px solid var(--border)' }}>
          <span className="section-tag">Local SEO Guide</span>
          <h3 style={{ fontSize: 'clamp(1.6rem, 3vw, 2.2rem)', fontWeight: 900, lineHeight: 1.2, marginTop: '1rem' }}>
            Local SEO: How to Get More Calls from Google
          </h3>
          <p style={{ color: 'var(--muted)', fontSize: '0.9rem', marginTop: '0.75rem' }}>
            26 November 2026 · 4 min read · By Muhammad Sanaullah
          </p>
          <img
            src="https://images.unsplash.com/photo-1524661135-423995f22d0b?auto=format&fit=crop&w=1200&q=80"
            alt="Map with location pins showing local businesses"
            style={{ width: '100%', borderRadius: 20, marginTop: '1.5rem', border: '1px solid var(--border)' }}
          />
          <div style={{ color: 'var(--muted)', fontSize: '1rem', lineHeight: 1.9, marginTop: '1.5rem' }}>
            <p>
              Local SEO is SEO for businesses that serve customers in one area — a city, a town,
              or a neighbourhood. When someone near you searches &ldquo;plumber near me&rdquo; or
              &ldquo;best dentist in Multan&rdquo;, Google shows a map with three local businesses
              at the top. Those three get most of the calls.
            </p>
            <h4 style={{ color: 'var(--text)', fontSize: '1.3rem', fontWeight: 800, marginTop: '1.75rem' }}>
              Start with your Google Business Profile
            </h4>
            <p style={{ marginTop: '1rem' }}>
              Your Google Business Profile is the free listing that shows your business on Google
              Maps and in local search. Fill it in completely: correct name, address, phone number,
              hours, services, and real photos. A complete profile ranks higher than an empty one.
              And keep your name, address, and phone number exactly the same everywhere on the
              internet — Google trusts businesses that are consistent.
            </p>
            <h4 style={{ color: 'var(--text)', fontSize: '1.3rem', fontWeight: 800, marginTop: '1.75rem' }}>
              Reviews bring calls
            </h4>
            <p style={{ marginTop: '1rem' }}>
              Reviews are one of the strongest local ranking signals. A business with many good,
              recent reviews shows up higher — and people trust it more. Ask happy customers to
              leave a review, and reply to every review you get, good or bad. It shows Google
              and customers that your business is active and cares.
            </p>
            <h4 style={{ color: 'var(--text)', fontSize: '1.3rem', fontWeight: 800, marginTop: '1.75rem' }}>
              Local pages and local links
            </h4>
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
        </article>

        {/* Article 3 — WordPress SEO */}
        <article id="blog-wordpress-seo-steps" style={{ maxWidth: 780, margin: '0 auto' }}>
          <span className="section-tag">WordPress Guide</span>
          <h3 style={{ fontSize: 'clamp(1.6rem, 3vw, 2.2rem)', fontWeight: 900, lineHeight: 1.2, marginTop: '1rem' }}>
            WordPress SEO: 5 Simple Steps to Rank Higher
          </h3>
          <p style={{ color: 'var(--muted)', fontSize: '0.9rem', marginTop: '0.75rem' }}>
            26 November 2026 · 5 min read · By Muhammad Sanaullah
          </p>
          <img
            src="https://images.unsplash.com/photo-1587620962725-abab7fe55159?auto=format&fit=crop&w=1200&q=80"
            alt="Computer screen showing website code"
            style={{ width: '100%', borderRadius: 20, marginTop: '1.5rem', border: '1px solid var(--border)' }}
          />
          <div style={{ color: 'var(--muted)', fontSize: '1rem', lineHeight: 1.9, marginTop: '1.5rem' }}>
            <p>
              WordPress powers a huge part of the internet, and it is one of the easiest platforms
              for SEO — if you set it up right. Here are five simple steps that make a real difference.
            </p>
            <h4 style={{ color: 'var(--text)', fontSize: '1.3rem', fontWeight: 800, marginTop: '1.75rem' }}>
              1. Install an SEO plugin
            </h4>
            <p style={{ marginTop: '1rem' }}>
              Install Yoast SEO or Rank Math and set it up properly. A good SEO plugin helps you
              write better titles and descriptions, creates your sitemap automatically, and warns
              you when a page needs work. It does not do SEO for you — but it makes the job much easier.
            </p>
            <h4 style={{ color: 'var(--text)', fontSize: '1.3rem', fontWeight: 800, marginTop: '1.75rem' }}>
              2. Make your website fast
            </h4>
            <p style={{ marginTop: '1rem' }}>
              Google ranks fast websites higher, and visitors leave slow ones. Use a light theme,
              compress your images before uploading, and keep only the plugins you really need.
              A fast website helps your rankings and your customers.
            </p>
            <h4 style={{ color: 'var(--text)', fontSize: '1.3rem', fontWeight: 800, marginTop: '1.75rem' }}>
              3. Write one page for one topic
            </h4>
            <p style={{ marginTop: '1rem' }}>
              Every page should answer one clear question or target one clear keyword. Write a
              clear title, use headings to organise your content, and answer the question properly.
              Thin, copied, or confusing pages do not rank — helpful pages do.
            </p>
            <h4 style={{ color: 'var(--text)', fontSize: '1.3rem', fontWeight: 800, marginTop: '1.75rem' }}>
              4. Connect Google Search Console
            </h4>
            <p style={{ marginTop: '1rem' }}>
              Google Search Console is free, and it shows you exactly which searches bring people
              to your website, which pages rank, and which errors need fixing. Check it every week.
              It is the single best tool for knowing what to fix next.
            </p>
            <h4 style={{ color: 'var(--text)', fontSize: '1.3rem', fontWeight: 800, marginTop: '1.75rem' }}>
              5. Keep your website updated and safe
            </h4>
            <p style={{ marginTop: '1rem' }}>
              Update WordPress, your theme, and your plugins regularly, and keep a backup. An
              outdated website is slow and unsafe, and Google does not trust it. Small, regular
              updates keep your website healthy and ranking.
            </p>
            <p style={{ marginTop: '1.25rem' }}>
              These five steps are simple, but most websites skip at least one of them. Fix all
              five, and your WordPress website will already be ahead of most competitors. If you
              want help with WordPress SEO for your website,{' '}
              <a href="/appointment" style={{ color: 'var(--accent)', fontWeight: 700 }}>
                book a free consultation
              </a>{' '}
              and let&apos;s talk.
            </p>
          </div>
        </article>
      </div>
    </section>
  );
}
