import { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

import IntroGate from './components/IntroGate.jsx';
import EnterScreen from './components/EnterScreen.jsx';
import Sidebar from './components/Sidebar.jsx';
import SlideControls from './components/SlideControls.jsx';

import Slide01Overview from './slides/Slide01Overview.jsx';
import Slide02Stats from './slides/Slide02Stats.jsx';
import Slide03Location from './slides/Slide03Location.jsx';
import Slide04RetailOverview from './slides/Slide04RetailOverview.jsx';
import Slide05RetailCategories from './slides/Slide05RetailCategories.jsx';
import Slide06Luxury from './slides/Slide06Luxury.jsx';
import Slide07Dining from './slides/Slide07Dining.jsx';
import Slide08Attractions from './slides/Slide08Attractions.jsx';
import Slide09Nickelodeon from './slides/Slide09Nickelodeon.jsx';
import Slide10SnowWater from './slides/Slide10SnowWater.jsx';
import Slide11Events from './slides/Slide11Events.jsx';
import Slide12Venues from './slides/Slide12Venues.jsx';
import Slide13Sponsorship from './slides/Slide13Sponsorship.jsx';
import Slide14Audience from './slides/Slide14Audience.jsx';
import Slide15Leasing from './slides/Slide15Leasing.jsx';
import Slide16Contact from './slides/Slide16Contact.jsx';

const slides = [
  { section: 'Overview', component: Slide01Overview },
  { section: 'Overview', component: Slide02Stats },
  { section: 'Why This Property', component: Slide03Location },
  { section: 'Retail', component: Slide04RetailOverview },
  { section: 'Retail', component: Slide05RetailCategories },
  { section: 'Luxury', component: Slide06Luxury },
  { section: 'Dining', component: Slide07Dining },
  { section: 'Attractions', component: Slide08Attractions },
  { section: 'Attractions', component: Slide09Nickelodeon },
  { section: 'Attractions', component: Slide10SnowWater },
  { section: 'Events', component: Slide11Events },
  { section: 'Events', component: Slide12Venues },
  { section: 'Sponsorship', component: Slide13Sponsorship },
  { section: 'Sponsorship', component: Slide14Audience },
  { section: 'Leasing', component: Slide15Leasing },
  { section: 'Contact', component: Slide16Contact },
];

const sections = [
  'Overview',
  'Why This Property',
  'Retail',
  'Luxury',
  'Dining',
  'Attractions',
  'Events',
  'Sponsorship',
  'Leasing',
  'Contact',
];

const slideVariants = {
  enter: (direction) => ({ x: direction > 0 ? '6%' : '-6%', opacity: 0 }),
  center: { x: 0, opacity: 1 },
  exit: (direction) => ({ x: direction > 0 ? '-6%' : '6%', opacity: 0 }),
};

function App() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [soundOn, setSoundOn] = useState(false);
  const [introComplete, setIntroComplete] = useState(false);
  const [entered, setEntered] = useState(false);
  const [direction, setDirection] = useState(1);

  const sectionStarts = useMemo(
    () => sections.map((section) => slides.findIndex((slide) => slide.section === section)),
    [],
  );

  const activeSection = slides[currentSlide].section;

  const goToSlide = (index) => {
    setCurrentSlide((prev) => {
      const next = Math.min(Math.max(index, 0), slides.length - 1);
      setDirection(next >= prev ? 1 : -1);
      return next;
    });
  };

  const goToSection = (section) => {
    const index = slides.findIndex((slide) => slide.section === section);
    if (index >= 0) goToSlide(index);
  };

  const nextSlide = () => goToSlide(currentSlide + 1);
  const prevSlide = () => goToSlide(currentSlide - 1);

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (!entered) return;
      if (event.key === 'ArrowRight' || event.key === 'PageDown') nextSlide();
      if (event.key === 'ArrowLeft' || event.key === 'PageUp') prevSlide();
      if (event.key === 's' || event.key === 'S') setSidebarOpen((v) => !v);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  });

  if (!introComplete) {
    return (
      <IntroGate
        soundOn={soundOn}
        onToggleSound={() => setSoundOn((v) => !v)}
        onComplete={() => setIntroComplete(true)}
      />
    );
  }

  if (!entered) {
    return <EnterScreen onEnter={() => setEntered(true)} />;
  }

  const ActiveSlide = slides[currentSlide].component;

  return (
    <div className="deck-root">
      <Sidebar
        open={sidebarOpen}
        sections={sections}
        sectionStarts={sectionStarts}
        activeSection={activeSection}
        onToggle={() => setSidebarOpen((v) => !v)}
        onNavigate={goToSection}
      />

      <main className={`deck-main ${sidebarOpen ? '' : 'focus'}`}>
        <AnimatePresence initial={false} custom={direction} mode="wait">
          <motion.div
            key={currentSlide}
            custom={direction}
            variants={slideVariants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ duration: 0.5, ease: [0.7, 0, 0.3, 1] }}
            style={{ position: 'absolute', inset: 0 }}
          >
            <ActiveSlide />
          </motion.div>
        </AnimatePresence>

        <SlideControls
          currentSlide={currentSlide}
          totalSlides={slides.length}
          sectionName={activeSection}
          onPrev={prevSlide}
          onNext={nextSlide}
        />
      </main>
    </div>
  );
}

export default App;
