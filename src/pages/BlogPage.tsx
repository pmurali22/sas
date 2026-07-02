import { Link } from 'react-router-dom'
import { SEOHead } from '../components/SEOHead'
import { blogPosts } from '../data/tools'

export function BlogPage() {
  return (
    <section className="page-card">
      <SEOHead title="Blog" description="Growth articles for founders building a zero-budget AI micro-SaaS." />
      <div className="section-heading">
        <span className="chip">Content strategy</span>
        <h1>Blog posts for SEO and trust</h1>
        <p>Use these posts to attract search traffic while you validate your first AI tools.</p>
      </div>
      <div className="blog-grid">
        {blogPosts.map((post) => (
          <article key={post.slug} className="blog-card">
            <h3>{post.title}</h3>
            <p>{post.excerpt}</p>
            <Link to="/">Back to the launch page</Link>
          </article>
        ))}
      </div>
    </section>
  )
}
