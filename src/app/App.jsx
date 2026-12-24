import { BrowserRouter, Navigate, Route, Routes } from 'react-router'
import AppShell from '../components/layout/AppShell.jsx'
import OverviewPage from '../pages/OverviewPage.jsx'
import PlaceholderPage from '../pages/PlaceholderPage.jsx'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<AppShell />}>
          <Route index element={<OverviewPage />} />
          <Route
            path="modules"
            element={
              <PlaceholderPage message="Module information will appear here." />
            }
          />
          <Route
            path="alerts"
            element={
              <PlaceholderPage message="Campus alerts will appear here." />
            }
          />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}

export default App
