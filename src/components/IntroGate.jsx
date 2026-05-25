import { useEffect, useState } from 'react';
import { Icon } from '../icons.jsx';

const introImages = [
  'https://images.unsplash.com/photo-1519566335946-e6f65f0f4fdf?auto=format&fit=crop&w=1800&q=80',
  'https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=1800&q=80',
  'https://images.unsplash.com/photo-1540039155732-68473678d8a2?auto=format&fit=crop&w=1800&q=80',
  'https://images.unsplash.com/photo-1555529669-e69e7aa0ba9a?auto=format&fit=crop&w=1800&q=80',
];

const IntroGate = ({ soundOn, onToggleSound, onComplete }) => {
  const [frame, setFrame] = useState(0);

  useEffect(() => {
    const frameTimer = setInterval(() => setFrame((v) => (v + 1) % introImages.length), 1500);
    const doneTimer = setTimeout(onComplete, 6000);
    return () => {
      clearInterval(frameTimer);
      clearTimeout(doneTimer);
    };
  }, [onComplete]);

  return (
    <section className="deck-slide">
      {introImages.map((src, i) => (
        <div
          key={src}
          className="bg-image ken-burns"
          style={{
            backgroundImage: `url(${src})`,
            opacity: frame === i ? 1 : 0,
            transition: 'opacity 0.9s ease',
          }}
        />
      ))}
      <div className="dark-overlay" />

      <div className="enter-top-bar">
        <span>An Interactive Sales Presentation</span>
        <span>Press → to advance</span>
      </div>

      <button className="intro-skip" onClick={onComplete} aria-label="Skip intro">
        <span>Skip Intro</span>
        <Icon name="arr-right" size={14} />
      </button>

      <div className="intro-progress">
        <div />
      </div>

      <button
        className="intro-sound"
        onClick={onToggleSound}
        aria-label={soundOn ? 'Mute' : 'Unmute'}
      >
        <Icon name={soundOn ? 'volume' : 'volume-off'} size={18} />
      </button>

      <div
        style={{
          position: 'absolute',
          inset: 0,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          zIndex: 4,
          flexDirection: 'column',
          textAlign: 'center',
          pointerEvents: 'none',
        }}
      >
        <div className="enter-eyebrow fade-in" style={{ animationDelay: '0.4s' }}>
          An Original Sales Presentation
        </div>
        <h1 className="enter-wordmark fade-up" style={{ animationDelay: '0.8s' }}>
          American <span className="gold">Dream</span>
        </h1>
        <div className="enter-tag fade-in" style={{ animationDelay: '1.4s' }}>
          The Center of Everything
        </div>
      </div>
    </section>
  );
};

export default IntroGate;
