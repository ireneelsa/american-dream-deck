import { Icon } from '../icons.jsx';

const cats = [
  { ic: 'gem', t: 'Luxury Flagships', d: 'Dedicated luxury corridor with concierge retail.' },
  { ic: 'globe', t: 'International Brands', d: 'European, Asian, and Latin American debut markets.' },
  { ic: 'tag', t: 'Pop-Ups & DTC', d: '12 zones for short-term launches and brand activations.' },
  { ic: 'building', t: 'Department Anchors', d: 'Multi-floor flagships from category leaders.' },
];

const Slide05RetailCategories = () => (
  <section className="deck-slide" data-screen-label="05 Retail Categories">
    <div className="slide-content" style={{ justifyContent: 'center' }}>
      <div className="eyebrow fade-in">Retail · Categories</div>
      <h2 className="slide-title fade-up" style={{ animationDelay: '0.12s', marginTop: '1rem', maxWidth: '1200px' }}>
        Four ways to <span className="gold" style={{ fontStyle: 'italic' }}>show up</span>.
      </h2>
      <div
        className="card-grid-2 fade-up"
        style={{ animationDelay: '0.35s', marginTop: '3.2rem', maxWidth: '1200px' }}
      >
        {cats.map((c, i) => (
          <div key={c.t} className="feature-card" style={{ padding: '2.2rem 2rem', minHeight: '180px' }}>
            <div className="ic"><Icon name={c.ic} size={26} /></div>
            <div className="ttl">{c.t}</div>
            <div className="dsc">{c.d}</div>
            <div
              style={{
                position: 'absolute',
                top: '1.2rem',
                right: '1.2rem',
                fontFamily: 'Cormorant Garamond, serif',
                color: 'var(--accent)',
                opacity: 0.4,
                fontSize: '1.4rem',
              }}
            >
              {String(i + 1).padStart(2, '0')}
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default Slide05RetailCategories;
