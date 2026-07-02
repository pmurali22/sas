import { SEOHead } from '../components/SEOHead'

export function DocsPage() {
  return (
    <section className="page-card">
      <SEOHead title="Docs" description="Architecture notes and launch guidance for the ApexTools AI micro-SaaS platform." />
      <div className="section-heading">
        <span className="chip">Architecture</span>
        <h1>Docs and next steps</h1>
        <p>The platform is structured to move from a free local prototype to a paid, multi-tool AI business without a rewrite.</p>
      </div>
      <div className="content-grid">
        <div className="panel-box">
          <h3>Frontend</h3>
          <p>React + Vite provides fast iteration and a lightweight, modern UI framework.</p>
        </div>
        <div className="panel-box">
          <h3>Data layer</h3>
          <p>Local storage powers the first auth and history flow. Supabase can replace it later with almost no app-level change.</p>
        </div>
        <div className="panel-box">
          <h3>AI integrations</h3>
          <p>Tool logic is isolated so future LLM provider swaps remain low-risk and highly testable.</p>
        </div>
        <div className="panel-box">
          <h3>Deployment</h3>
          <p>Vercel, Netlify, and GitHub Pages all fit this static-first architecture with minimal cost.</p>
        </div>
      </div>
    </section>
  )
}
