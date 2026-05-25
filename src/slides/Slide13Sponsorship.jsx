import { Icon } from '../icons.jsx';

const tiers = [
  {
    name: 'Presenting',
    price: 'Starting $2.5M',
    sub: '12-month exclusivity',
    perks: [
      'Property naming integration',
      'Full-property visual takeover rights',
      'Owned event calendar (2+ flagship)',
      'Custom digital signage network',
      'Dedicated activation footprint',
    ],
    featured: true,
  },
  {
    name: 'Category',
    price: 'Starting $750K',
    sub: 'Category exclusivity',
    perks: [
      'One-of-one in your category',
      'Co-branded marketing campaigns',
      '6-month exclusivity window',
      'Dedicated retail zone integration',
      'Quarterly performance reporting',
    ],
  },
  {
    name: 'Activation',
    price: 'Starting $150K',
    sub: 'Event-based',
    perks: [
      'Pop-up footprint (30-90 days)',
      'Programmable LED + signage',
      'Sampling rights, on-site staffing',
      'Social/UGC campaign integration',
      'Performance attribution package',
    ],
  },
];

const Slide13Sponsorship = () => (
  <section className="deck-slide" data-screen-label="13 Sponsorship Tiers">
    <div className="slide-content" style={{ justifyContent: 'center' }}>
      <div className="eyebrow fade-in">Sponsorship · Tiers</div>
      <h2 className="slide-title fade-up" style={{ animationDelay: '0.12s', marginTop: '1rem', maxWidth: '1200px' }}>
        Three ways to <span className="gold" style={{ fontStyle: 'italic' }}>own</span> the conversation.
      </h2>
      <div className="card-grid-3 fade-up" style={{ animationDelay: '0.35s', marginTop: '3rem' }}>
        {tiers.map((t) => (
          <div key={t.name} className={`tier-card ${t.featured ? 'featured' : ''}`}>
            {t.featured && <div className="featured-tag">Most Visible</div>}
            <div
              style={{
                fontSize: '0.6rem',
                letterSpacing: '0.32em',
                textTransform: 'uppercase',
                color: 'var(--muted)',
              }}
            >
              Tier
            </div>
            <h3 style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: '2.4rem', letterSpacing: '0.02em' }}>
              {t.name}
            </h3>
            <div>
              <div className="gold" style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: '1.6rem' }}>
                {t.price}
              </div>
              <div
                style={{
                  fontSize: '0.62rem',
                  letterSpacing: '0.3em',
                  textTransform: 'uppercase',
                  color: 'var(--muted)',
                  marginTop: '0.2rem',
                }}
              >
                {t.sub}
              </div>
            </div>
            <ul
              style={{
                listStyle: 'none',
                padding: 0,
                margin: '0.4rem 0 0',
                display: 'flex',
                flexDirection: 'column',
                gap: '0.65rem',
                flex: 1,
              }}
            >
              {t.perks.map((p) => (
                <li
                  key={p}
                  style={{
                    display: 'flex',
                    gap: '0.7rem',
                    alignItems: 'flex-start',
                    fontSize: '0.82rem',
                    lineHeight: 1.45,
                    color: 'rgba(245,245,245,0.85)',
                  }}
                >
                  <span style={{ color: 'var(--accent)', marginTop: '4px' }}>
                    <Icon name="check" size={14} />
                  </span>
                  <span>{p}</span>
                </li>
              ))}
            </ul>
            <button
              type="button"
              className={t.featured ? 'gold-button' : 'outline-button'}
              style={{ marginTop: '0.6rem', justifyContent: 'center', textAlign: 'center', display: 'flex' }}
            >
              <span>Request Details</span>
            </button>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default Slide13Sponsorship;
