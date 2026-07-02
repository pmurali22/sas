import { Link } from 'react-router-dom'
import { SEOHead } from '../components/SEOHead'

export function NotFoundPage() {
  return (
    <section className="page-card centered">
      <SEOHead title="Page not found" description="The page you requested could not be found." />
      <h1>404</h1>
      <p>The route you tried to open does not exist yet.</p>
      <Link className="primary-button" to="/">
        Back home
      </Link>
    </section>
  )
}
