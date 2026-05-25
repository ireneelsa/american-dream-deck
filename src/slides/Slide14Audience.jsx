import CounterNumber from './CounterNumber.jsx';

const demos = [
  { lbl: 'Ages 18–34', pct: 42 },
  { lbl: 'Ages 35–45', pct: 26 },
  { lbl: 'Family / HHI Household', pct: 64 },
  { lbl: 'Tri-State Repeat Visitor', pct: 58 },
  { lbl: 'Tourist / International', pct: 22 },
];

const heroStats = [
  { v: 40, s: 'M+', l: 'Annual Visitors' },
  { v: 92, s: 'K', p: '$', l: 'Average Household Income' },
  { v: 68, s: '%', l: 'Visitors Aged 18–45' },
];

const Slide14Audience = () => (
  <section className="deck-slide" data-screen-label="14 Audience">
    <div className="slide-content" style={{ justifyContent: 'center' }}>
      <div className="eyebrow fade-in">Audience · Data</div>
      <h2 className="slide-title fade-up" style={{ animationDelay: '0.12s', marginTop: '1rem', maxWidth: '1200px' }}>
        Reach the audience
        <br />
        that <span className="gold" style={{ fontStyle: 'italic' }}>actually spends</span>.
      </h2>
      <div
        className="fade-up"
        style={{
          animationDelay: '0.4s',
          marginTop: '3rem',
          display: 'grid',
          gridTemplateColumns: '1fr 1.2fr',
          gap: '4rem',
        }}
      >
        <div style={{ display: 'flex', flexDirection: 'column', gap: '2.2rem' }}>
          {heroStats.map((s, i) => (
            <div key={s.l} style={{ borderTop: '1px solid var(--line)', paddingTop: '1.2rem' }}>
              <div className="stat-number" style={{ fontSize: 'clamp(2.5rem, 4.5vw, 4.5rem)' }}>
                <CounterNumber
                  value={s.v}
                  prefix={s.p || ''}
                  suffix={s.s || ''}
                  duration={1700 + i * 150}
                />
              </div>
              <div
                style={{
                  fontSize: '0.66rem',
                  letterSpacing: '0.3em',
                  textTransform: 'uppercase',
                  color: 'var(--muted)',
                  marginTop: '0.4rem',
                }}
              >
                {s.l}
              </div>
            </div>
          ))}
        </div>
        <div className="slide-card" style={{ padding: '2rem 2.4rem' }}>
          <div
            style={{
              fontSize: '0.62rem',
              letterSpacing: '0.32em',
              textTransform: 'uppercase',
              color: 'var(--muted)',
              marginBottom: '1.2rem',
            }}
          >
            Audience Composition
          </div>
          {demos.map((d, i) => (
            <div key={d.lbl} className="demo-row">
              <div className="lbl">{d.lbl}</div>
              <div className="bar">
                <div style={{ width: `${d.pct}%`, animationDelay: `${i * 0.12}s` }} />
              </div>
              <div className="pct">{d.pct}%</div>
            </div>
          ))}
          <div
            style={{
              marginTop: '1.4rem',
              fontSize: '0.6rem',
              letterSpacing: '0.28em',
              textTransform: 'uppercase',
              color: 'rgba(255,255,255,0.35)',
            }}
          >
            Source · On-property exit survey 2024 · n = 4,210
          </div>
        </div>
      </div>
    </div>
  </section>
);

export default Slide14Audience;
