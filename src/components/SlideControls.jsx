import { Icon } from '../icons.jsx';

const SlideControls = ({ currentSlide, totalSlides, sectionName, onPrev, onNext }) => (
  <>
    <div className="section-tag">
      <span className="dot">●</span>
      {sectionName}
    </div>
    <div className="slide-controls">
      <div className="slide-counter">
        <span className="cur">{String(currentSlide + 1).padStart(2, '0')}</span>
        <span> / {String(totalSlides).padStart(2, '0')}</span>
      </div>
      <div className="slide-arrows">
        <button
          type="button"
          className="arrow-btn"
          onClick={onPrev}
          disabled={currentSlide === 0}
          aria-label="Previous"
        >
          <Icon name="arr-left" size={16} />
        </button>
        <button
          type="button"
          className="arrow-btn"
          onClick={onNext}
          disabled={currentSlide === totalSlides - 1}
          aria-label="Next"
        >
          <Icon name="arr-right" size={16} />
        </button>
      </div>
    </div>
  </>
);

export default SlideControls;
