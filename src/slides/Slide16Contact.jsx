import { Icon } from '../icons.jsx';

const Slide16Contact = () => (
  <section className="deck-slide" data-screen-label="16 Contact">
    <div
      className="bg-image slow-pan"
      style={{
        backgroundImage:
          'url(https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=2200&q=80)',
        opacity: 0.3,
      }}
    />
    <div className="darker-overlay" />
    <div className="slide-content" style={{ justifyContent: 'center', alignItems: 'center', textAlign: 'center' }}>
      <div className="frame-corners"><span /></div>
      <div className="eyebrow fade-in">Let's Talk</div>
      <h2
        className="deck-headline fade-up"
        style={{ animationDelay: '0.15s', marginTop: '1.2rem', fontSize: 'clamp(2.8rem, 6.5vw, 7rem)' }}
      >
        Let's build
        <br />
        something <span className="gold" style={{ fontStyle: 'italic' }}>together</span>.
      </h2>
      <p
        className="fade-in subtle-text"
        style={{ animationDelay: '0.4s', marginTop: '2rem', maxWidth: '560px', fontSize: '1rem', lineHeight: 1.7 }}
      >
        Tenancy, sponsorship, or a one-off activation — start the conversation with the leasing team today.
      </p>
      <div
        className="fade-up"
        style={{
          animationDelay: '0.65s',
          marginTop: '3rem',
          display: 'flex',
          gap: '1.2rem',
          flexWrap: 'wrap',
          justifyContent: 'center',
        }}
      >
        <button type="button" className="gold-button">
          <span>Book a Venue</span>
          <Icon name="arr-right" size={14} />
        </button>
        <button type="button" className="outline-button">
          <span>Start a Leasing Conversation</span>
        </button>
      </div>
      <a
        href="mailto:leasing@example.com"
        className="fade-in"
        style={{
          animationDelay: '0.9s',
          marginTop: '2.4rem',
          fontSize: '0.78rem',
          letterSpacing: '0.28em',
          textTransform: 'uppercase',
          color: 'rgba(245,245,245,0.78)',
          display: 'flex',
          alignItems: 'center',
          gap: '0.6rem',
        }}
      >
        <Icon name="mail" size={14} />
        <span>leasing @ amdream.example</span>
      </a>
      <div
        style={{
          position: 'absolute',
          left: 0,
          right: 0,
          bottom: '6rem',
          display: 'flex',
          justifyContent: 'center',
          gap: '2rem',
          color: 'rgba(255,255,255,0.55)',
        }}
      >
        <a href="#" aria-label="LinkedIn" className="ghost-button" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <Icon name="linkedin" size={16} />
          <span>LinkedIn</span>
        </a>
        <a href="#" aria-label="Instagram" className="ghost-button" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <Icon name="instagram" size={16} />
          <span>Instagram</span>
        </a>
      </div>
    </div>
  </section>
);

export default Slide16Contact;
