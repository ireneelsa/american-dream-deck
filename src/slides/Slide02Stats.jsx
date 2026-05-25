import CounterNumber from './CounterNumber.jsx';

const stats = [
  { value: 3, suffix: 'M', label: 'Square Feet' },
  { value: 40, suffix: 'M+', label: 'Annual Visitors' },
  { value: 500, suffix: '+', label: 'Brands & Tenants' },
  { value: 5, prefix: '$', suffix: 'B', label: 'Total Investment' },
  { value: 16, suffix: 'M', label: 'Regional Population' },
];

const Slide02Stats = () => (
  <section className="deck-slide" data-screen-label="02 By the Numbers">
    <div className="slide-content" style={{ justifyContent: 'center' }}>
      <div className="eyebrow fade-in">By The Numbers</div>
      <h2 className="slide-title fade-up" style={{ animationDelay: '0.15s', marginTop: '1rem', maxWidth: '1200px' }}>
        Scale That Changes
        <br />
        the <span className="gold" style={{ fontStyle: 'italic' }}>Conversation</span>.
      </h2>
      <div className="card-grid-5 fade-up" style={{ animationDelay: '0.4s', marginTop: '4rem' }}>
        {stats.map((s, i) => (
          <div key={s.label} className="slide-card" style={{ padding: '2rem 1.5rem', textAlign: 'left' }}>
            <div className="stat-number">
              <CounterNumber
                value={s.value}
                prefix={s.prefix || ''}
                suffix={s.suffix || ''}
                duration={1600 + i * 120}
              />
            </div>
            <div
              style={{
                marginTop: '1rem',
                fontSize: '0.68rem',
                letterSpacing: '0.28em',
                textTransform: 'uppercase',
                color: 'var(--muted)',
              }}
            >
              {s.label}
            </div>
            <div style={{ marginTop: '1rem', height: '1px', width: '32px', background: 'var(--accent)' }} />
          </div>
        ))}
      </div>
      <div
        className="fade-in"
        style={{
          animationDelay: '0.8s',
          marginTop: '3rem',
          fontSize: '0.7rem',
          letterSpacing: '0.28em',
          textTransform: 'uppercase',
          color: 'var(--muted)',
          maxWidth: '720px',
        }}
      >
        Source · Internal property data, NJ DOT regional analysis, 2024 visitor counts
      </div>
    </div>
  </section>
);

export default Slide02Stats;
