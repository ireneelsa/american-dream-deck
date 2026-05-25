const venues = [
  { t: 'Main Stage', cap: '5,000', sub: 'Capacity', d: 'Full proscenium, broadcast-ready' },
  { t: 'Expo Hall', cap: '150K', sub: 'Sq Ft', d: 'Trade shows, conferences, exhibitions' },
  { t: 'Outdoor Zones', cap: '4', sub: 'Activation Zones', d: 'Plaza, terrace, riverfront, rooftop' },
  { t: 'VIP Spaces', cap: '12', sub: 'Private Suites', d: 'Reception, hospitality, green rooms' },
];

const Slide12Venues = () => (
  <section className="deck-slide" data-screen-label="12 Venue Capabilities">
    <div className="slide-content" style={{ justifyContent: 'center' }}>
      <div className="eyebrow fade-in">Venue Capabilities</div>
      <h2 className="slide-title fade-up" style={{ animationDelay: '0.12s', marginTop: '1rem', maxWidth: '1200px' }}>
        Four spaces.
        <br />
        One <span className="gold" style={{ fontStyle: 'italic' }}>turnkey</span> operation.
      </h2>
      <div className="card-grid-4 fade-up" style={{ animationDelay: '0.4s', marginTop: '3rem' }}>
        {venues.map((v, i) => (
          <div
            key={v.t}
            className="feature-card"
            style={{ padding: '2rem', minHeight: '260px', display: 'flex', flexDirection: 'column' }}
          >
            <div
              style={{
                fontSize: '0.6rem',
                letterSpacing: '0.32em',
                textTransform: 'uppercase',
                color: 'var(--muted)',
              }}
            >
              Venue · {String(i + 1).padStart(2, '0')}
            </div>
            <div className="stat-number" style={{ fontSize: 'clamp(2rem, 3.4vw, 3.4rem)', marginTop: '1.5rem' }}>
              {v.cap}
            </div>
            <div
              style={{
                fontSize: '0.62rem',
                letterSpacing: '0.32em',
                textTransform: 'uppercase',
                color: 'rgba(255,255,255,0.6)',
                marginTop: '0.3rem',
              }}
            >
              {v.sub}
            </div>
            <div style={{ flex: 1 }} />
            <div
              className="ttl"
              style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: '1.5rem', marginTop: '1.2rem' }}
            >
              {v.t}
            </div>
            <div className="dsc" style={{ marginTop: '0.4rem' }}>{v.d}</div>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default Slide12Venues;
