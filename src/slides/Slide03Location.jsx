import { Icon } from '../icons.jsx';

const bullets = [
  { ic: 'train', t: 'Direct NJ Transit Rail Access', d: 'Dedicated station, 15 min from Penn' },
  { ic: 'road', t: 'Three Major Highway Corridors', d: 'I-95, NJ Turnpike, Route 3' },
  { ic: 'map-pin', t: '20 Minutes from Midtown NYC', d: 'Express bus + ferry routes' },
  { ic: 'plane', t: 'Two International Airports', d: 'EWR · JFK · 30 min' },
];

const Slide03Location = () => (
  <section className="deck-slide" data-screen-label="03 Location & Access">
    <div
      className="slide-content"
      style={{
        display: 'grid',
        gridTemplateColumns: '1.05fr 1fr',
        gap: '4rem',
        alignItems: 'center',
        padding: 'clamp(2rem, 4vw, 5rem)',
      }}
    >
      <div
        className="fade-up"
        style={{
          position: 'relative',
          height: '70%',
          alignSelf: 'center',
          border: '1px solid var(--line)',
          borderTop: '2px solid var(--accent)',
          background: 'rgba(255,255,255,0.02)',
          overflow: 'hidden',
        }}
      >
        <svg
          viewBox="0 0 600 600"
          style={{ position: 'absolute', inset: 0, width: '100%', height: '100%' }}
          preserveAspectRatio="xMidYMid slice"
        >
          <path d="M -20 240 Q 150 200 280 260 T 620 220" stroke="rgba(201,168,76,0.18)" strokeWidth="40" fill="none" />
          {Array.from({ length: 14 }).map((_, i) => (
            <line key={`h${i}`} x1="0" y1={i * 45} x2="600" y2={i * 45} stroke="rgba(255,255,255,0.04)" />
          ))}
          {Array.from({ length: 14 }).map((_, i) => (
            <line key={`v${i}`} x1={i * 45} y1="0" x2={i * 45} y2="600" stroke="rgba(255,255,255,0.04)" />
          ))}
          <path d="M 80 600 L 280 320 L 580 380" stroke="rgba(255,255,255,0.14)" strokeWidth="2" fill="none" />
          <path d="M 0 480 L 380 320 L 600 100" stroke="rgba(255,255,255,0.14)" strokeWidth="2" fill="none" />
          <path d="M 200 0 L 280 320 L 320 600" stroke="rgba(255,255,255,0.14)" strokeWidth="2" fill="none" />
          <circle cx="120" cy="380" r="6" fill="rgba(255,255,255,0.45)" />
          <text x="135" y="385" fill="rgba(255,255,255,0.6)" fontSize="11" fontFamily="Inter" letterSpacing="2">
            NYC · MANHATTAN
          </text>
          <circle cx="280" cy="320" r="14" fill="#c9a84c" />
          <circle cx="280" cy="320" r="28" fill="none" stroke="#c9a84c" strokeOpacity="0.5">
            <animate attributeName="r" values="14;40;14" dur="3s" repeatCount="indefinite" />
            <animate attributeName="stroke-opacity" values="0.6;0;0.6" dur="3s" repeatCount="indefinite" />
          </circle>
          <text x="300" y="318" fill="#c9a84c" fontSize="13" fontFamily="Cormorant Garamond" letterSpacing="3">
            AMERICAN DREAM
          </text>
          <text x="300" y="334" fill="rgba(201,168,76,0.7)" fontSize="9" fontFamily="Inter" letterSpacing="2">
            EAST RUTHERFORD · NJ
          </text>
          <circle cx="220" cy="500" r="4" fill="rgba(255,255,255,0.45)" />
          <text x="232" y="504" fill="rgba(255,255,255,0.5)" fontSize="9" fontFamily="Inter" letterSpacing="1.5">
            EWR · NEWARK INTL
          </text>
          <circle cx="430" cy="430" r="4" fill="rgba(255,255,255,0.45)" />
          <text x="442" y="434" fill="rgba(255,255,255,0.5)" fontSize="9" fontFamily="Inter" letterSpacing="1.5">
            JFK · INTERNATIONAL
          </text>
        </svg>
        <div
          style={{
            position: 'absolute',
            top: '1rem',
            left: '1rem',
            fontSize: '0.6rem',
            letterSpacing: '0.32em',
            textTransform: 'uppercase',
            color: 'rgba(255,255,255,0.5)',
          }}
        >
          Regional Access Map
        </div>
        <div
          style={{
            position: 'absolute',
            bottom: '1rem',
            right: '1rem',
            fontSize: '0.55rem',
            letterSpacing: '0.3em',
            textTransform: 'uppercase',
            color: 'rgba(255,255,255,0.3)',
          }}
        >
          ° 40.81°N · 74.08°W
        </div>
      </div>

      <div className="fade-up" style={{ animationDelay: '0.2s' }}>
        <div className="eyebrow">Location & Access</div>
        <h2 className="slide-title" style={{ marginTop: '1rem', fontSize: 'clamp(2rem, 3.6vw, 4rem)' }}>
          Minutes from Manhattan.
          <br />
          <span className="gold" style={{ fontStyle: 'italic' }}>Millions</span> of reasons to visit.
        </h2>
        <ul
          style={{
            listStyle: 'none',
            padding: 0,
            margin: '2.5rem 0',
            display: 'flex',
            flexDirection: 'column',
            gap: '1.2rem',
          }}
        >
          {bullets.map((b) => (
            <li
              key={b.t}
              style={{
                display: 'flex',
                gap: '1.2rem',
                alignItems: 'flex-start',
                borderTop: '1px solid var(--line)',
                paddingTop: '1rem',
              }}
            >
              <div style={{ color: 'var(--accent)', marginTop: '2px' }}>
                <Icon name={b.ic} size={20} />
              </div>
              <div>
                <div style={{ fontSize: '0.9rem', letterSpacing: '0.04em', marginBottom: '0.2rem' }}>{b.t}</div>
                <div style={{ fontSize: '0.78rem', color: 'var(--muted)' }}>{b.d}</div>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  </section>
);

export default Slide03Location;
