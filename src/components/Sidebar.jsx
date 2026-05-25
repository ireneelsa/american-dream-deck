import { Icon } from '../icons.jsx';

const sectionIcons = {
  Overview: 'sparkles',
  'Why This Property': 'map-pin',
  Retail: 'store',
  Luxury: 'gem',
  Dining: 'chef',
  Attractions: 'ticket',
  Events: 'building',
  Sponsorship: 'handshake',
  Leasing: 'badge-dollar',
  Contact: 'send',
};

const Sidebar = ({ open, sections, sectionStarts, activeSection, onNavigate, onToggle }) => (
  <>
    <aside className={`sidebar ${open ? '' : 'closed'}`}>
      <div className="sidebar-brand">
        <div className="b-eyebrow">Sales Deck</div>
        <div className="b1">American</div>
        <div className="b2">Dream</div>
      </div>
      <nav className="sidebar-nav">
        {sections.map((s, i) => {
          const isActive = activeSection === s;
          return (
            <button
              key={s}
              type="button"
              className={`nav-item ${isActive ? 'active' : ''}`}
              onClick={() => onNavigate(s)}
              aria-label={`Go to ${s}`}
            >
              <Icon name={sectionIcons[s] || 'circle'} size={15} />
              <span style={{ flex: 1 }}>{s}</span>
              <span className="nav-idx">{String(sectionStarts[i] + 1).padStart(2, '0')}</span>
            </button>
          );
        })}
      </nav>
      <div className="sidebar-foot">
        <a href="#" aria-label="LinkedIn">
          <Icon name="linkedin" size={14} />
        </a>
        <a href="#" aria-label="Instagram">
          <Icon name="instagram" size={14} />
        </a>
        <span style={{ marginLeft: 'auto', fontSize: '0.55rem', letterSpacing: '0.24em' }}>
          v1.0
        </span>
      </div>
    </aside>

    <button
      type="button"
      className={`collapse-btn ${open ? 'open' : 'closed'}`}
      onClick={onToggle}
      aria-label={open ? 'Collapse sidebar' : 'Open sidebar'}
    >
      <Icon name={open ? 'chev-left' : 'chev-right'} size={16} />
    </button>
  </>
);

export default Sidebar;
