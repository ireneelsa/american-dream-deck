const Slide04RetailOverview = () => (
  <section className="deck-slide" data-screen-label="04 Retail Overview">
    <div
      className="bg-image ken-burns"
      style={{
        backgroundImage:
          'url(https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=2000&q=80)',
      }}
    />
    <div className="dark-overlay" />
    <div className="slide-content" style={{ justifyContent: 'center' }}>
      <div className="eyebrow fade-in">Retail · Section 02</div>
      <h2 className="slide-title fade-up" style={{ animationDelay: '0.15s', marginTop: '1rem', maxWidth: '1200px' }}>
        A retail environment
        <br />
        <span className="gold" style={{ fontStyle: 'italic' }}>unlike</span> any other.
      </h2>
      <p
        className="fade-in subtle-text"
        style={{ animationDelay: '0.4s', marginTop: '1.6rem', maxWidth: '640px', fontSize: '1rem', lineHeight: 1.7 }}
      >
        The east coast's most diversified shopping ecosystem — flagship luxury houses, chef-driven dining, and the only
        indoor theme park in North America. All under one roof.
      </p>
      <div
        className="fade-up"
        style={{ animationDelay: '0.7s', marginTop: '3rem', display: 'flex', gap: '1rem', flexWrap: 'wrap' }}
      >
        <div className="stat-pill"><span className="num">500+</span> Brands</div>
        <div className="stat-pill"><span className="num">3M</span> Sq Ft</div>
        <div className="stat-pill"><span className="num">$2,800+</span> Sales Per Sq Ft</div>
        <div className="stat-pill"><span className="num">4.5h</span> Avg Dwell</div>
      </div>
    </div>
  </section>
);

export default Slide04RetailOverview;
