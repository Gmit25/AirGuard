function Header({ title, isSidebarOpen, onMenuClick }) {
  return (
    <header className="app-header">
      <div className="app-header__title-group">
        <button
          className="app-header__menu-button"
          type="button"
          aria-label={isSidebarOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-controls="primary-sidebar"
          aria-expanded={isSidebarOpen}
          onClick={onMenuClick}
        >
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            aria-hidden="true"
          >
            {isSidebarOpen ? (
              <path d="m6 6 12 12M18 6 6 18" />
            ) : (
              <path d="M4 7h16M4 12h16M4 17h16" />
            )}
          </svg>
        </button>
        <h1 className="app-header__title">{title}</h1>
      </div>

      <div className="app-header__meta">
        <div
          className="app-header__status"
          aria-label="Campus monitoring status: preview mode"
        >
          <span className="app-header__status-dot" aria-hidden="true" />
          <span>Preview mode</span>
        </div>
        <span className="app-header__updated">Last updated: Not available</span>
      </div>
    </header>
  )
}

export default Header
