import { Link, NavLink } from 'react-router'

const navigationItems = [
  {
    label: 'Overview',
    to: '/',
    icon: (
      <>
        <rect x="3.5" y="3.5" width="7" height="7" rx="1.5" />
        <rect x="13.5" y="3.5" width="7" height="7" rx="1.5" />
        <rect x="3.5" y="13.5" width="7" height="7" rx="1.5" />
        <rect x="13.5" y="13.5" width="7" height="7" rx="1.5" />
      </>
    ),
  },
  {
    label: 'Modules',
    to: '/modules',
    icon: (
      <>
        <path d="M4 7.5 12 3l8 4.5-8 4.5-8-4.5Z" />
        <path d="m4 12 8 4.5 8-4.5M4 16.5 12 21l8-4.5" />
      </>
    ),
  },
  {
    label: 'Alerts',
    to: '/alerts',
    icon: (
      <>
        <path d="M10.3 4.4 2.8 17.2A1.9 1.9 0 0 0 4.4 20h15.2a1.9 1.9 0 0 0 1.6-2.8L13.7 4.4a2 2 0 0 0-3.4 0Z" />
        <path d="M12 9v4m0 3h.01" />
      </>
    ),
  },
]

function Sidebar({ isOpen, onNavigate }) {
  return (
    <aside
      id="primary-sidebar"
      className={`app-sidebar${isOpen ? ' app-sidebar--open' : ''}`}
    >
      <Link className="app-sidebar__brand" to="/" onClick={onNavigate}>
        <span className="app-sidebar__brand-mark" aria-hidden="true">
          <svg viewBox="0 0 32 32" fill="none">
            <path
              d="M25.5 6.5C17 6.5 9 9.2 9 17.2c0 4.6 3.3 7.3 7 7.3 7.7 0 9.5-9.3 9.5-18Z"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M7 25c3.2-5 7.1-8.7 12-11"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
            />
          </svg>
        </span>
        <span className="app-sidebar__brand-copy">
          <span className="app-sidebar__brand-name">AirGuard</span>
          <span className="app-sidebar__brand-caption">CAMPUS AIR QUALITY</span>
        </span>
      </Link>

      <nav className="app-sidebar__nav" aria-label="Primary navigation">
        <span className="app-sidebar__section-label">Workspace</span>
        {navigationItems.map(({ label, to, icon }) => (
          <NavLink
            key={to}
            to={to}
            end={to === '/'}
            className={({ isActive }) =>
              `app-sidebar__link${isActive ? ' app-sidebar__link--active' : ''}`
            }
            onClick={onNavigate}
          >
            <svg
              className="app-sidebar__icon"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.7"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              {icon}
            </svg>
            <span>{label}</span>
          </NavLink>
        ))}
      </nav>

      <div className="app-sidebar__footer">
        <span className="app-sidebar__footer-indicator" aria-hidden="true" />
        <span>Campus monitoring</span>
      </div>
    </aside>
  )
}

export default Sidebar
