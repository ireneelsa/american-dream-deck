import { Icon } from '../icons.jsx';

const attractions = [
  { ic: 'roller', t: 'Theme Park', d: '35 indoor rides · 8.5 acres', sub: 'Family entertainment anchor' },
  { ic: 'snowflake', t: 'Indoor Snow Park', d: 'Real-snow slopes · year-round', sub: 'Only one in the Americas' },
  { ic: 'waves', t: 'Indoor Water Park', d: '40+ slides · wave pool', sub: 'Largest indoor in NJ' },
  { ic: 'star', t: 'Sea Life & Aquarium', d: '3,000 species · immersive', sub: 'Discovery destination' },
];

const Slide08Attractions = () => (
  <section className="deck-slide" data-screen-label="08 Attractions Overview">
    <div className="slide-content" style={{ justifyContent: 'center' }}>
      <div className="eyebrow fade-in">Attractions · Section 04</div>
      <h2 className="slide-title fade-up" style={{ animationDelay: '0.12s', marginTop: '1rem', maxWidth: '1200px' }}>
        No mall on earth
        <br />
        <span className="gold" style={{ fontStyle: 'italic' }}>does this</span>.
      </h2>
      <p
        className="fade-in subtle-text"
        style={{ animationDelay: '0.4s', marginTop: '1.5rem', maxWidth: '620px', fontSize: '1rem', lineHeight: 1.7 }}
      >
        Four anchor attractions transform a shopping trip into a full-day destination — and triple the average dwell
        time of a traditional mall.
      </p>
      <div className="card-grid-4 fade-up" style={{ animationDelay: '0.6s', marginTop: '3.2rem' }}>
        {attractions.map((a) => (
          <div key={a.t} className="feature-card" style={{ padding: '2rem 1.5rem', minHeight: '210px' }}>
            <div className="ic"><Icon name={a.ic} size={26} /></div>
            <div className="ttl" style={{ fontSize: '1.4rem' }}>{a.t}</div>
            <div className="dsc">{a.d}</div>
            <div
              style={{
                marginTop: '1.2rem',
                paddingTop: '0.8rem',
                borderTop: '1px solid var(--line)',
                fontSize: '0.62rem',
                letterSpacing: '0.3em',
                textTransform: 'uppercase',
                color: 'var(--accent)',
              }}
            >
              {a.sub}
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default Slide08Attractions;
