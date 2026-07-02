import { useEffect, useState } from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import { Layout } from './components/Layout'
import { BlogPage } from './pages/BlogPage'
import { DashboardPage } from './pages/DashboardPage'
import { DocsPage } from './pages/DocsPage'
import { HomePage } from './pages/HomePage'
import { NotFoundPage } from './pages/NotFoundPage'
import { ToolPage } from './pages/ToolPage'

type User = {
  name: string
  email: string
}

function AppRoutes() {
  const [theme, setTheme] = useState<'dark' | 'light'>(() => {
    const saved = window.localStorage.getItem('apextools-theme')
    if (saved === 'dark' || saved === 'light') {
      return saved
    }

    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
  })
  const [user, setUser] = useState<User | null>(() => {
    const saved = window.localStorage.getItem('apextools-user')
    return saved ? JSON.parse(saved) : null
  })
  const [usageHistory, setUsageHistory] = useState<string[]>(() => {
    const saved = window.localStorage.getItem('apextools-history')
    return saved ? JSON.parse(saved) : []
  })

  useEffect(() => {
    document.documentElement.dataset.theme = theme
    window.localStorage.setItem('apextools-theme', theme)
  }, [theme])

  useEffect(() => {
    if (user) {
      window.localStorage.setItem('apextools-user', JSON.stringify(user))
    } else {
      window.localStorage.removeItem('apextools-user')
    }
  }, [user])

  useEffect(() => {
    window.localStorage.setItem('apextools-history', JSON.stringify(usageHistory))
  }, [usageHistory])

  const handleUsageLog = (toolTitle: string) => {
    setUsageHistory((existing) => [toolTitle, ...existing].slice(0, 10))
  }

  return (
    <Layout
      theme={theme}
      onToggleTheme={() => setTheme((current) => (current === 'dark' ? 'light' : 'dark'))}
      isAuthenticated={Boolean(user)}
      userEmail={user?.email ?? null}
    >
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route
          path="/dashboard"
          element={
            <DashboardPage
              user={user}
              usageHistory={usageHistory}
              onAuthenticate={setUser}
              onLogout={() => setUser(null)}
            />
          }
        />
        <Route path="/tools/:slug" element={<ToolPage onUsageLog={handleUsageLog} />} />
        <Route path="/blog" element={<BlogPage />} />
        <Route path="/docs" element={<DocsPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </Layout>
  )
}

function App() {
  return (
    <BrowserRouter>
      <AppRoutes />
    </BrowserRouter>
  )
}

export default App
