import { Icon } from '../icons.jsx';

const stats = [
  { v: '8.5', l: 'Acres Indoor' },
  { v: '35', l: 'Rides & Coasters' },
  { v: '365', l: 'Days Open / Year' },
];

const Slide09Nickelodeon = () => (
  <section className="deck-slide" data-screen-label="09 Indoor Theme Park">
    <div
      className="bg-image ken-burns"
      style={{
        backgroundImage:
          'url(https://images.unsplash.com/photo-1568849676085-51415703900f?auto=format&fit=crop&w=2200&q=80)',
      }}
    />
    <div className="gradient-overlay" />
    <div className="slide-content" style={{ justifyContent: 'flex-end', paddingBottom: '5rem' }}>
      <div className="eyebrow fade-in">Featured Attraction</div>
      <h2 className="slide-title fade-up" style={{ animationDelay: '0.15s', marginTop: '1rem', maxWidth: '1200px' }}>
        35 rides. One <span className="gold" style={{ fontStyle: 'italic' }}>indoor</span> theme park.
      </h2>
      <p
        className="fade-in subtle-text"
        style={{ animationDelay: '0.4s', marginTop: '1.5rem', maxWidth: '600px', fontSize: '1rem', lineHeight: 1.7 }}
      >
        North America's only indoor theme park anchors the experience — weather-proof, climate-controlled, and built
        for families to stay all day.
      </p>
      <div
        className="fade-up"
        style={{ animationDelay: '0.7s', marginTop: '2.5rem', display: 'flex', gap: '3rem', alignItems: 'center' }}
      >
        {stats.map((s) => (
          <div key={s.l}>
            <div className="stat-number" style={{ fontSize: 'clamp(2rem, 4vw, 4rem)' }}>{s.v}</div>
            <div
              style={{
                marginTop: '0.4rem',
                fontSize: '0.62rem',
                letterSpacing: '0.3em',
                textTransform: 'uppercase',
                color: 'rgba(255,255,255,0.6)',
              }}
            >
              {s.l}
            </div>
          </div>
        ))}
      </div>
      <div className="fade-up" style={{ animationDelay: '0.95s', marginTop: '2.5rem' }}>
        <button type="button" className="gold-button">
          <span>Learn More</span>
          <Icon name="arr-right" size={14} />
        </button>
      </div>
    </div>
  </section>
);

export default Slide09Nickelodeon;
