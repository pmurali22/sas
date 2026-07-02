import { useState } from 'react'
import { SEOHead } from '../components/SEOHead'

type DashboardPageProps = {
  user: { name: string; email: string } | null
  usageHistory: string[]
  onAuthenticate: (user: { name: string; email: string }) => void
  onLogout: () => void
}

export function DashboardPage({ user, usageHistory, onAuthenticate, onLogout }: DashboardPageProps) {
  const [mode, setMode] = useState<'login' | 'signup'>('login')
  const [form, setForm] = useState({ name: '', email: '' })
  const [copyState, setCopyState] = useState<'idle' | 'copied'>('idle')

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    onAuthenticate({ name: form.name || 'Founder', email: form.email || 'founder@example.com' })
  }

  const referralCode = user?.email ? user.email.split('@')[0].toLowerCase().replace(/[^a-z0-9]/g, '') : 'founder'
  const referralLink = `${window.location.origin}/?ref=${referralCode}`

  const handleCopyReferral = async () => {
    try {
      await navigator.clipboard.writeText(referralLink)
      setCopyState('copied')
      window.setTimeout(() => setCopyState('idle'), 1800)
    } catch {
      setCopyState('idle')
    }
  }

  if (user) {
    return (
      <section className="page-card dashboard-panel">
        <SEOHead title="Dashboard" description="Manage your account, tool usage, and future upgrades for ApexTools AI." />
        <div className="section-heading">
          <span className="chip">Workspace</span>
          <h1>Welcome back, {user.name}</h1>
        </div>
        <p>Your free workspace is ready. Track recent runs, prepare your first premium upgrade, and watch for product-market fit signals.</p>
        <div className="stats-grid">
          <div className="stat-card">
            <strong>{usageHistory.length}</strong>
            <span>Recent tool runs</span>
          </div>
          <div className="stat-card">
            <strong>Free</strong>
            <span>Current plan</span>
          </div>
        </div>
        <div className="panel-box referral-box">
          <h3>Referral rewards</h3>
          <p>Share your invite link and earn credit when a friend upgrades to Pro.</p>
          <div className="referral-row">
            <code>{referralLink}</code>
            <button className="ghost-button" type="button" onClick={handleCopyReferral}>
              {copyState === 'copied' ? 'Copied' : 'Copy'}
            </button>
          </div>
        </div>
        <div className="panel-box">
          <h3>Usage history</h3>
          {usageHistory.length === 0 ? (
            <p>No runs yet. Try a tool to build your first history log.</p>
          ) : (
            <ul>
              {usageHistory.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          )}
        </div>
        <button className="ghost-button" type="button" onClick={onLogout}>
          Sign out
        </button>
      </section>
    )
  }

  return (
    <section className="page-card dashboard-panel">
      <SEOHead title="Sign in" description="Create a free account to track your usage history and manage your ApexTools workspace." />
      <div className="section-heading">
        <span className="chip">Authentication</span>
        <h1>{mode === 'login' ? 'Access your workspace' : 'Create your free account'}</h1>
      </div>
      <form className="auth-form" onSubmit={handleSubmit}>
        {mode === 'signup' && (
          <label>
            <span>Your name</span>
            <input value={form.name} onChange={(event) => setForm({ ...form, name: event.target.value })} placeholder="Alex" />
          </label>
        )}
        <label>
          <span>Email</span>
          <input type="email" value={form.email} onChange={(event) => setForm({ ...form, email: event.target.value })} placeholder="alex@startup.com" />
        </label>
        <button className="primary-button" type="submit">
          {mode === 'login' ? 'Continue' : 'Create account'}
        </button>
      </form>
      <p>
        {mode === 'login' ? 'Need a new account?' : 'Already have one?'}{' '}
        <button className="text-link" type="button" onClick={() => setMode(mode === 'login' ? 'signup' : 'login')}>
          {mode === 'login' ? 'Create one' : 'Sign in'}
        </button>
      </p>
    </section>
  )
}
