import { Component } from 'react'
import { Routes, Route } from 'react-router-dom'
import LandingPage from './components/LandingPage.jsx'
import PrivacyPage from './components/PrivacyPage.jsx'
import NotFoundPage from './components/NotFoundPage.jsx'
import ChurchesPage from './components/ChurchesPage.jsx'

// The pages, shared by the browser (main.jsx) and the build's pre-render (entry-server.jsx).
// Every route here must also be listed in scripts/prerender.mjs so it gets its own HTML file.

class ErrorBoundary extends Component {
  state = { hasError: false }
  static getDerivedStateFromError() { return { hasError: true } }
  render() {
    if (this.state.hasError) {
      return (
        <div style={{ minHeight: '100dvh', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'sans-serif', color: '#57534e' }}>
          <div style={{ textAlign: 'center' }}>
            <p style={{ fontSize: '1.25rem', marginBottom: '0.5rem' }}>Something went wrong.</p>
            <p style={{ fontSize: '0.875rem', color: '#78716c' }}>Please refresh the page.</p>
          </div>
        </div>
      )
    }
    return this.props.children
  }
}

export default function App() {
  return (
    <ErrorBoundary>
      <Routes>
        <Route path="/"        element={<LandingPage />} />
        <Route path="/privacy" element={<PrivacyPage />} />
        <Route path="/churches" element={<ChurchesPage />} />
        <Route path="*"        element={<NotFoundPage />} />
      </Routes>
    </ErrorBoundary>
  )
}
