const lines = [
  'Two James Beard-recognized chef concepts',
  'Curated international food hall — 32 stalls',
  'Late-night lounges and rooftop terrace',
  'Standalone fine dining w/ private event spaces',
  'F&B spend up 34% year-over-year',
];

const Slide07Dining = () => (
  <section className="deck-slide" data-screen-label="07 Dining & Lifestyle">
    <div
      className="slide-content"
      style={{ display: 'grid', gridTemplateColumns: '1.4fr 1fr', gap: '3.5rem', padding: 0 }}
    >
      <div className="fade-in" style={{ position: 'relative', overflow: 'hidden' }}>
        <div
          className="bg-image ken-burns"
          style={{
            backgroundImage:
              'url(https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=2000&q=80)',
          }}
        />
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background: 'linear-gradient(90deg, transparent 60%, var(--bg) 100%)',
          }}
        />
        <div
          style={{
            position: 'absolute',
            left: '2rem',
            bottom: '2rem',
            fontSize: '0.6rem',
            letterSpacing: '0.32em',
            textTransform: 'uppercase',
            color: 'rgba(255,255,255,0.55)',
          }}
        >
          The Dining Hall — Level 2
        </div>
      </div>

      <div
        className="fade-up"
        style={{
          animationDelay: '0.2s',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          paddingRight: 'clamp(2rem, 4vw, 5rem)',
        }}
      >
        <div className="eyebrow">Dining & Lifestyle</div>
        <h2 className="slide-title" style={{ marginTop: '1rem', fontSize: 'clamp(2rem, 3.4vw, 3.8rem)' }}>
          100+ dining experiences.
          <br />
          <span className="gold" style={{ fontStyle: 'italic' }}>Zero</span> afterthoughts.
        </h2>
        <ul
          style={{
            listStyle: 'none',
            padding: 0,
            marginTop: '2.4rem',
            display: 'flex',
            flexDirection: 'column',
            gap: '0.9rem',
          }}
        >
          {lines.map((line, i) => (
            <li
              key={line}
              style={{
                display: 'flex',
                gap: '1rem',
                alignItems: 'flex-start',
                borderTop: i === 0 ? 0 : '1px solid var(--line)',
                paddingTop: i === 0 ? 0 : '0.9rem',
              }}
            >
              <span
                style={{
                  color: 'var(--accent)',
                  fontFamily: 'Cormorant Garamond, serif',
                  fontSize: '1rem',
                  minWidth: '24px',
                }}
              >
                {String(i + 1).padStart(2, '0')}
              </span>
              <span style={{ fontSize: '0.92rem', lineHeight: 1.55, color: 'rgba(245,245,245,0.85)' }}>{line}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  </section>
);

export default Slide07Dining;
