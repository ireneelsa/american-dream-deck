const Slide01Overview = () => (
  <section className="deck-slide" data-screen-label="01 Overview">
    <div
      className="bg-image ken-burns"
      style={{
        backgroundImage:
          'url(https://images.unsplash.com/photo-1519566335946-e6f65f0f4fdf?auto=format&fit=crop&w=2200&q=80)',
      }}
    />
    <div className="gradient-overlay" />
    <div
      style={{
        position: 'absolute',
        inset: 0,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        zIndex: 2,
        padding: '0 2rem',
      }}
    >
      <div style={{ textAlign: 'center', maxWidth: '1300px' }}>
        <div className="eyebrow fade-in" style={{ animationDelay: '0.1s', marginBottom: '1.5rem' }}>
          Chapter One · Overview
        </div>
        <h1 className="deck-headline fade-up" style={{ animationDelay: '0.25s' }}>
          The Center
          <br />
          of <span className="gold" style={{ fontStyle: 'italic' }}>Everything</span>
        </h1>
        <p
          className="fade-in"
          style={{
            animationDelay: '0.65s',
            marginTop: '2rem',
            fontSize: 'clamp(0.85rem, 1.1vw, 1.05rem)',
            letterSpacing: '0.32em',
            textTransform: 'uppercase',
            color: 'rgba(255,255,255,0.78)',
          }}
        >
          40M Visitors · 3M Sq Ft · One Destination
        </p>
        <div
          className="gold-grow"
          style={{
            height: '1px',
            background: 'var(--accent)',
            width: '160px',
            margin: '2.5rem auto 0',
          }}
        />
      </div>
    </div>
  </section>
);

export default Slide01Overview;
