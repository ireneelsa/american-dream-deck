import { useState } from 'react';
import { Icon } from '../icons.jsx';

const tabs = {
  Luxury: {
    h: 'Join the most prestigious retail address on the east coast.',
    d: 'Flagship opportunities along the dedicated luxury corridor — turnkey buildout support, white-glove concierge, and category exclusivity options for global maisons.',
    s: '$2,800+ sales / sq ft',
    bullets: [
      'Flagship-only · 5,000–15,000 sq ft',
      'Maison-grade concierge program',
      'Architectural review with luxury merchandising team',
      '36-month minimum term',
    ],
  },
  Retail: {
    h: 'High volume. High visibility. High growth.',
    d: 'Inline boxes, end-caps, and anchor positions fed by 40M annual visitors and a 4.5-hour average dwell time. Aggressive growth co-tenancy across every level.',
    s: '4.5 hour average dwell time',
    bullets: [
      '1,000–25,000 sq ft inline / anchor',
      'Co-marketed launch program',
      'Performance attribution dashboard',
      '24–60 month flexible terms',
    ],
  },
  'F&B': {
    h: 'Feed the experience.',
    d: 'A diversified food and beverage program — food hall stalls, standalone pads, ghost kitchen build-outs, kiosks, and chef-driven fine dining adjacent to event venues.',
    s: 'F&B spend up 34% YoY',
    bullets: [
      'Food hall · 600–1,200 sq ft stalls',
      'Standalone restaurant pads',
      'Late-night liquor licenses available',
      'Event-adjacent positioning',
    ],
  },
  'Pop-Up': {
    h: 'Test. Launch. Activate.',
    d: 'Flexible 30-day to 6-month terms across 12 dedicated zones — purpose-built for DTC launches, seasonal retail, experiential brands, and incubator partners.',
    s: '12 dedicated pop-up zones',
    bullets: [
      '30–180 day terms',
      'Turnkey buildout package',
      'Visual merch + signage support',
      'Brand activation kit included',
    ],
  },
};

const Slide15Leasing = () => {
  const [active, setActive] = useState('Luxury');
  const data = tabs[active];

  return (
    <section className="deck-slide" data-screen-label="15 Leasing Paths">
      <div className="slide-content" style={{ justifyContent: 'center' }}>
        <div className="eyebrow fade-in">Leasing Paths</div>
        <h2 className="slide-title fade-up" style={{ animationDelay: '0.12s', marginTop: '1rem', maxWidth: '1200px' }}>
          Choose the path.
          <br />
          <span className="gold" style={{ fontStyle: 'italic' }}>Own</span> the moment.
        </h2>
        <div className="tabs-row fade-up" style={{ animationDelay: '0.3s', marginTop: '2.6rem' }}>
          {Object.keys(tabs).map((tab) => (
            <button
              key={tab}
              type="button"
              className={`tab-btn ${active === tab ? 'active' : ''}`}
              onClick={() => setActive(tab)}
            >
              {tab}
            </button>
          ))}
        </div>
        <div key={active} className="tab-panel">
          <h3
            style={{
              fontFamily: 'Cormorant Garamond, serif',
              fontSize: 'clamp(1.8rem, 3.4vw, 3.4rem)',
              lineHeight: 1.05,
              marginBottom: '1.2rem',
            }}
          >
            {data.h}
          </h3>
          <p
            style={{
              fontSize: '1rem',
              lineHeight: 1.75,
              color: 'rgba(245,245,245,0.78)',
              maxWidth: '780px',
              marginBottom: '1.6rem',
            }}
          >
            {data.d}
          </p>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: '1fr 1fr',
              gap: '1.5rem 2.5rem',
              maxWidth: '780px',
              marginBottom: '1.8rem',
            }}
          >
            {data.bullets.map((b) => (
              <div
                key={b}
                style={{
                  display: 'flex',
                  gap: '0.7rem',
                  alignItems: 'flex-start',
                  fontSize: '0.86rem',
                  color: 'rgba(245,245,245,0.78)',
                }}
              >
                <span style={{ color: 'var(--accent)', marginTop: '2px' }}>
                  <Icon name="check" size={14} />
                </span>
                <span>{b}</span>
              </div>
            ))}
          </div>
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              flexWrap: 'wrap',
              gap: '1rem',
            }}
          >
            <div
              style={{
                fontFamily: 'Cormorant Garamond, serif',
                fontSize: '1.4rem',
                color: 'var(--accent)',
                letterSpacing: '0.06em',
              }}
            >
              {data.s}
            </div>
            <button type="button" className="gold-button">
              <span>Start Conversation</span>
              <Icon name="arr-right" size={14} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Slide15Leasing;
