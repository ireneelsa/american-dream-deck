import { Icon } from '../icons.jsx';

const Slide10SnowWater = () => (
  <section className="deck-slide" data-screen-label="10 Snow & Water">
    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', height: '100%' }}>
      <div className="fade-in" style={{ position: 'relative', overflow: 'hidden' }}>
        <div
          className="bg-image ken-burns"
          style={{
            backgroundImage:
              'url(https://images.unsplash.com/photo-1551524559-8af4e6624178?auto=format&fit=crop&w=1600&q=80)',
          }}
        />
        <div className="darker-overlay" />
        <div
          style={{
            position: 'absolute',
            inset: 0,
            padding: '3rem 2.5rem',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
          }}
        >
          <div style={{ color: 'var(--accent)', display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
            <Icon name="snowflake" size={20} />
            <span style={{ fontSize: '0.65rem', letterSpacing: '0.32em', textTransform: 'uppercase' }}>
              Indoor Snow Park
            </span>
          </div>
          <div>
            <h3
              style={{
                fontFamily: 'Cormorant Garamond, serif',
                fontSize: 'clamp(2rem, 3.2vw, 3.6rem)',
                lineHeight: 0.95,
                letterSpacing: '-0.01em',
              }}
            >
              Real snow.
              <br />
              Year-round.
            </h3>
            <div style={{ marginTop: '1.4rem', display: 'flex', gap: '2rem' }}>
              <div>
                <div className="stat-number" style={{ fontSize: '2.2rem' }}>180K</div>
                <div
                  style={{
                    fontSize: '0.58rem',
                    letterSpacing: '0.3em',
                    textTransform: 'uppercase',
                    color: 'var(--muted)',
                    marginTop: '0.2rem',
                  }}
                >
                  Sq Ft Slope
                </div>
              </div>
              <div>
                <div className="stat-number" style={{ fontSize: '2.2rem' }}>4</div>
                <div
                  style={{
                    fontSize: '0.58rem',
                    letterSpacing: '0.3em',
                    textTransform: 'uppercase',
                    color: 'var(--muted)',
                    marginTop: '0.2rem',
                  }}
                >
                  Trails
                </div>
              </div>
            </div>
            <p
              className="subtle-text"
              style={{ marginTop: '1.4rem', maxWidth: '380px', fontSize: '0.85rem', lineHeight: 1.6 }}
            >
              The only indoor real-snow ski slope in the Americas — operating 365 days at a controlled 28°F.
            </p>
          </div>
        </div>
        <div
          style={{ position: 'absolute', top: 0, bottom: 0, right: 0, width: '1px', background: 'var(--accent)', opacity: 0.4 }}
        />
      </div>

      <div className="fade-in" style={{ position: 'relative', overflow: 'hidden' }}>
        <div
          className="bg-image ken-burns"
          style={{
            backgroundImage:
              'url(https://images.unsplash.com/photo-1576013551627-0cc20b96c2a7?auto=format&fit=crop&w=1600&q=80)',
          }}
        />
        <div className="darker-overlay" />
        <div
          style={{
            position: 'absolute',
            inset: 0,
            padding: '3rem 2.5rem',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
          }}
        >
          <div style={{ color: 'var(--accent)', display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
            <Icon name="waves" size={20} />
            <span style={{ fontSize: '0.65rem', letterSpacing: '0.32em', textTransform: 'uppercase' }}>
              Indoor Water Park
            </span>
          </div>
          <div>
            <h3
              style={{
                fontFamily: 'Cormorant Garamond, serif',
                fontSize: 'clamp(2rem, 3.2vw, 3.6rem)',
                lineHeight: 0.95,
                letterSpacing: '-0.01em',
              }}
            >
              40 slides.
              <br />
              One wave pool.
            </h3>
            <div style={{ marginTop: '1.4rem', display: 'flex', gap: '2rem' }}>
              <div>
                <div className="stat-number" style={{ fontSize: '2.2rem' }}>1.5M</div>
                <div
                  style={{
                    fontSize: '0.58rem',
                    letterSpacing: '0.3em',
                    textTransform: 'uppercase',
                    color: 'var(--muted)',
                    marginTop: '0.2rem',
                  }}
                >
                  Gallons
                </div>
              </div>
              <div>
                <div className="stat-number" style={{ fontSize: '2.2rem' }}>84°F</div>
                <div
                  style={{
                    fontSize: '0.58rem',
                    letterSpacing: '0.3em',
                    textTransform: 'uppercase',
                    color: 'var(--muted)',
                    marginTop: '0.2rem',
                  }}
                >
                  Year-Round
                </div>
              </div>
            </div>
            <p
              className="subtle-text"
              style={{ marginTop: '1.4rem', maxWidth: '380px', fontSize: '0.85rem', lineHeight: 1.6 }}
            >
              The largest indoor water park in the northeast — a daycation destination 70 miles from any beach.
            </p>
          </div>
        </div>
      </div>
    </div>
  </section>
);

export default Slide10SnowWater;
