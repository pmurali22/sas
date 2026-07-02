import { Link } from 'react-router-dom'
import { SEOHead } from '../components/SEOHead'
import { ToolCard } from '../components/ToolCard'
import { blogPosts, faqs, pillars, pricingTiers, tools, usageStats } from '../data/tools'

export function HomePage() {
  return (
    <>
      <SEOHead
        title="AI micro-SaaS starter"
        description="Launch free-tier AI tools with strong SEO, modular architecture, and monetization-ready onboarding."
      />
      <section className="hero-section">
        <div className="hero-copy">
          <span className="chip">Zero-budget startup stack</span>
          <h1>Turn one useful tool into a profitable AI platform.</h1>
          <p>
            ApexTools AI combines a fast-launch UI, SEO-rich landing pages, free-tier auth, and a modular tool architecture that can grow to 100+ utilities.
          </p>
          <div className="hero-actions">
            <Link className="primary-button" to="/dashboard">
              Start free
            </Link>
            <a className="ghost-button" href="#tools">
              Explore tools
            </a>
          </div>
          <div className="stats-grid">
            {usageStats.map((stat) => (
              <div key={stat.label} className="stat-card">
                <strong>{stat.value}</strong>
                <span>{stat.label}</span>
              </div>
            ))}
          </div>
        </div>
        <div className="hero-panel">
          <h2>Why this stack works</h2>
          <ul>
            {pillars.map((pillar) => (
              <li key={pillar}>{pillar}</li>
            ))}
          </ul>
        </div>
      </section>

      <section id="tools" className="page-card">
        <div className="section-heading">
          <span className="chip">Launch-ready tools</span>
          <h2>Start with the highest-converting utilities</h2>
        </div>
        <div className="tool-grid">
          {tools.map((tool) => (
            <ToolCard key={tool.slug} tool={tool} />
          ))}
        </div>
      </section>

      <section className="page-card">
        <div className="section-heading">
          <span className="chip">Monetization</span>
          <h2>Free tier first, premium upgrades after traction</h2>
        </div>
        <div className="pricing-grid">
          {pricingTiers.map((tier) => (
            <article key={tier.name} className={`pricing-card${tier.featured ? ' featured' : ''}`}>
              <h3>{tier.name}</h3>
              <p className="price">{tier.price}</p>
              <p>{tier.description}</p>
              <ul>
                {tier.perks.map((perk) => (
                  <li key={perk}>{perk}</li>
                ))}
              </ul>
              <div className="pricing-actions">
                <a className={tier.featured ? 'primary-button' : 'ghost-button'} href={tier.checkoutLink} target={tier.checkoutLink.startsWith('http') ? '_blank' : undefined} rel={tier.checkoutLink.startsWith('http') ? 'noreferrer' : undefined}>
                  {tier.ctaLabel}
                </a>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="page-card">
        <div className="section-heading">
          <span className="chip">SEO & growth</span>
          <h2>Every page is built to convert and rank</h2>
        </div>
        <div className="content-grid">
          <div>
            <h3>Landing pages</h3>
            <p>Hero sections, trust signals, FAQs, and CTA blocks support both product-led growth and search acquisition.</p>
          </div>
          <div>
            <h3>Blog content</h3>
            <p>Articles and SEO metadata help you build topical authority around your AI utility category.</p>
          </div>
        </div>
      </section>

      <section className="page-card">
        <div className="section-heading">
          <span className="chip">FAQ</span>
          <h2>Simple answers for fast-moving founders</h2>
        </div>
        <div className="faq-list">
          {faqs.map((item) => (
            <details key={item.question} className="faq-item">
              <summary>{item.question}</summary>
              <p>{item.answer}</p>
            </details>
          ))}
        </div>
      </section>

      <section className="page-card">
        <div className="section-heading">
          <span className="chip">From the blog</span>
          <h2>Growth content that supports the launch</h2>
        </div>
        <div className="blog-grid">
          {blogPosts.map((post) => (
            <article key={post.slug} className="blog-card">
              <h3>{post.title}</h3>
              <p>{post.excerpt}</p>
              <Link to="/blog">Read article</Link>
            </article>
          ))}
        </div>
      </section>
    </>
  )
}
