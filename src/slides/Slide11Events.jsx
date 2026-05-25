import { Icon } from '../icons.jsx';

const types = [
  { ic: 'mic', t: 'Concert Series', d: 'Headliner acts, residencies, intimate showcases' },
  { ic: 'flag', t: 'Brand Activations', d: 'Immersive experiences, product launches, OOH integrations' },
  { ic: 'briefcase', t: 'Corporate Events', d: 'Galas, conferences, summits, private VIP buyouts' },
];

const Slide11Events = () => (
  <section className="deck-slide" data-screen-label="11 Events Platform">
    <div className="slide-content" style={{ justifyContent: 'center' }}>
      <div className="eyebrow fade-in">Events · Section 05</div>
      <h2 className="slide-title fade-up" style={{ animationDelay: '0.12s', marginTop: '1rem', maxWidth: '1200px' }}>
        The world's stage.
        <br />
        <span className="gold" style={{ fontStyle: 'italic' }}>Inside</span> a mall.
      </h2>
      <p
        className="fade-in subtle-text"
        style={{ animationDelay: '0.4s', marginTop: '1.5rem', maxWidth: '640px', fontSize: '1rem', lineHeight: 1.7 }}
      >
        Three programming tracks turn the property into a year-round venue — with built-in retail, dining, and
        accommodation already on-site.
      </p>
      <div
        className="card-grid-3 fade-up"
        style={{ animationDelay: '0.6s', marginTop: '3rem', maxWidth: '1300px' }}
      >
        {types.map((e, i) => (
          <div key={e.t} className="feature-card" style={{ padding: '2.4rem 2rem', minHeight: '220px' }}>
            <div className="ic"><Icon name={e.ic} size={28} /></div>
            <div className="ttl">{e.t}</div>
            <div className="dsc">{e.d}</div>
            <div
              style={{
                marginTop: '1.6rem',
                paddingTop: '1rem',
                borderTop: '1px solid var(--line)',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
              }}
            >
              <span
                style={{
                  fontSize: '0.6rem',
                  letterSpacing: '0.3em',
                  textTransform: 'uppercase',
                  color: 'var(--muted)',
                }}
              >
                Track {String(i + 1).padStart(2, '0')}
              </span>
              <span style={{ color: 'var(--accent)' }}>
                <Icon name="arr-right" size={14} stroke={1.2} />
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default Slide11Events;
