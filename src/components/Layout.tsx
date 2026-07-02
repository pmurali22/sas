import type { ReactNode } from 'react'
import { Link, NavLink } from 'react-router-dom'

type LayoutProps = {
  children: ReactNode
  theme: 'dark' | 'light'
  onToggleTheme: () => void
  isAuthenticated: boolean
  userEmail: string | null
}

export function Layout({ children, theme, onToggleTheme, isAuthenticated, userEmail }: LayoutProps) {
  return (
    <div className="app-shell">
      <header className="topbar">
        <Link className="brand" to="/">
          <span className="brand-badge">⚡</span>
          ApexTools AI
        </Link>
        <nav className="nav-links" aria-label="Primary navigation">
          <NavLink to="/">Home</NavLink>
          <NavLink to="/blog">Blog</NavLink>
          <NavLink to="/docs">Docs</NavLink>
          <NavLink to="/dashboard">Dashboard</NavLink>
        </nav>
        <div className="topbar-actions">
          <button className="ghost-button" type="button" onClick={onToggleTheme}>
            {theme === 'dark' ? '☀️' : '🌙'}
          </button>
          {isAuthenticated ? (
            <span className="chip">{userEmail}</span>
          ) : (
            <Link className="primary-button" to="/dashboard">
              Sign in
            </Link>
          )}
        </div>
      </header>

      <main>{children}</main>

      <footer className="footer">
        <p>Built for zero-budget founders who want a real product, fast.</p>
        <p>Open-source foundations • free-tier deployment • monetization-ready.</p>
      </footer>
    </div>
  )
}
