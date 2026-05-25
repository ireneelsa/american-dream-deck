const stats = [
  { v: '200K', l: 'Sq Ft Luxury Corridor' },
  { v: '$2,800', l: 'Sales / Sq Ft' },
  { v: '24', l: 'Maison Slots' },
];

const Slide06Luxury = () => (
  <section className="deck-slide" data-screen-label="06 Luxury Wing">
    <div
      className="bg-image ken-burns"
      style={{
        backgroundImage:
          'url(https://images.unsplash.com/photo-1441984904996-e0b6ba687e04?auto=format&fit=crop&w=2200&q=80)',
      }}
    />
    <div className="darker-overlay" />
    <div className="slide-content" style={{ justifyContent: 'center', alignItems: 'center', textAlign: 'center' }}>
      <div className="frame-corners"><span /></div>
      <div className="eyebrow fade-in">The Luxury Wing</div>
      <h2
        className="slide-title fade-up"
        style={{ animationDelay: '0.15s', marginTop: '1.2rem', maxWidth: '1100px', fontSize: 'clamp(2.5rem, 5vw, 5rem)' }}
      >
        Where luxury
        <br />
        finds its <span className="gold" style={{ fontStyle: 'italic' }}>flagship</span>.
      </h2>
      <p
        className="fade-in subtle-text"
        style={{ animationDelay: '0.4s', marginTop: '2rem', maxWidth: '620px', fontSize: '1.05rem', lineHeight: 1.75 }}
      >
        A dedicated 200,000 sq ft corridor — purpose-built for maisons that demand presentation parity with Madison
        Avenue, Place Vendôme, and Ginza.
      </p>
      <div
        className="fade-up"
        style={{ animationDelay: '0.7s', marginTop: '3rem', display: 'flex', gap: '3rem', alignItems: 'center' }}
      >
        {stats.map((s) => (
          <div key={s.l} style={{ textAlign: 'center' }}>
            <div className="stat-number" style={{ fontSize: 'clamp(2rem, 3.6vw, 3.6rem)' }}>{s.v}</div>
            <div
              style={{
                marginTop: '0.4rem',
                fontSize: '0.62rem',
                letterSpacing: '0.32em',
                textTransform: 'uppercase',
                color: 'rgba(255,255,255,0.6)',
              }}
            >
              {s.l}
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default Slide06Luxury;
