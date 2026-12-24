import { useEffect, useState } from 'react'
import { Outlet, useLocation } from 'react-router'
import Header from './Header.jsx'
import Sidebar from './Sidebar.jsx'
import './AppShell.css'

const pageTitles = {
  '/': 'Overview',
  '/modules': 'Modules',
  '/alerts': 'Alerts',
}

function AppShell() {
  const [openSidebarPath, setOpenSidebarPath] = useState(null)
  const location = useLocation()
  const isSidebarOpen = openSidebarPath === location.pathname
  const pageTitle = pageTitles[location.pathname] ?? 'Overview'

  useEffect(() => {
    if (!isSidebarOpen) return undefined

    function closeOnEscape(event) {
      if (event.key === 'Escape') setOpenSidebarPath(null)
    }

    window.addEventListener('keydown', closeOnEscape)
    return () => window.removeEventListener('keydown', closeOnEscape)
  }, [isSidebarOpen])

  return (
    <div className="app-shell">
      <a className="app-shell__skip-link" href="#main-content">
        Skip to content
      </a>
      {isSidebarOpen && (
        <button
          className="app-shell__backdrop"
          type="button"
          aria-label="Close navigation menu"
          onClick={() => setOpenSidebarPath(null)}
        />
      )}
      <Sidebar
        isOpen={isSidebarOpen}
        onNavigate={() => setOpenSidebarPath(null)}
      />
      <div className="app-shell__content">
        <Header
          title={pageTitle}
          isSidebarOpen={isSidebarOpen}
          onMenuClick={() =>
            setOpenSidebarPath(isSidebarOpen ? null : location.pathname)
          }
        />
        <main id="main-content" className="app-shell__main">
          <div className="app-shell__container">
            <Outlet />
          </div>
        </main>
      </div>
    </div>
  )
}

export default AppShell
