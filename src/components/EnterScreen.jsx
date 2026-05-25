import { Icon } from '../icons.jsx';

const EnterScreen = ({ onEnter }) => (
  <section className="deck-slide enter-stage">
    <div
      className="bg-image slow-pan"
      style={{
        backgroundImage:
          'url(https://images.unsplash.com/photo-1555529669-e69e7aa0ba9a?auto=format&fit=crop&w=2000&q=80)',
        opacity: 0.35,
      }}
    />
    <div className="dark-overlay" />

    <div className="enter-top-bar">
      <span>Interactive Sales Deck · v1.0</span>
      <span>Best Viewed Full Screen</span>
    </div>

    <div className="frame-corners">
      <span />
    </div>

    <div
      style={{
        position: 'relative',
        zIndex: 3,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        textAlign: 'center',
      }}
    >
      <div className="enter-eyebrow fade-in" style={{ animationDelay: '0.1s' }}>
        Property · Meadowlands, NJ
      </div>
      <h1 className="enter-wordmark fade-up" style={{ animationDelay: '0.25s' }}>
        American <span className="gold">Dream</span>
      </h1>
      <div className="enter-tag fade-in" style={{ animationDelay: '0.55s' }}>
        The Center of Everything
      </div>
      <button
        className="gold-button fade-up"
        style={{ animationDelay: '0.85s', padding: '1.25rem 4rem', fontSize: '0.74rem' }}
        onClick={onEnter}
        type="button"
      >
        <span>Enter</span>
        <Icon name="arr-right" size={14} />
      </button>
      <div
        className="fade-in"
        style={{
          animationDelay: '1.2s',
          marginTop: '1.6rem',
          fontSize: '0.6rem',
          letterSpacing: '0.32em',
          textTransform: 'uppercase',
          color: 'rgba(255,255,255,0.4)',
        }}
      >
        16 Slides · 5 Sections · ~7 Min
      </div>
    </div>

    <div className="enter-socials">
      <a href="#" aria-label="LinkedIn">
        <Icon name="linkedin" size={18} />
      </a>
      <a href="#" aria-label="Instagram">
        <Icon name="instagram" size={18} />
      </a>
    </div>

    <div className="enter-meta">
      <div className="l">© 2026</div>
      <div>All Rights Reserved</div>
    </div>
  </section>
);

export default EnterScreen;
