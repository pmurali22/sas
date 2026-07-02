import { Link } from 'react-router-dom'
import type { Tool } from '../data/tools'

type ToolCardProps = { tool: Tool }

export function ToolCard({ tool }: ToolCardProps) {
  return (
    <Link
      className="tool-card"
      to={`/tools/${tool.slug}`}
      style={{
        borderColor: `${tool.accent}22`,
        boxShadow: `0 20px 45px ${tool.accent}16`,
      }}
    >
      <div className="tool-label-row">
        <span className="chip">{tool.category}</span>
        <span className="chip accent">{tool.badge}</span>
      </div>
      <h3>{tool.title}</h3>
      <p>{tool.description}</p>
      <span className="link-arrow">Open tool →</span>
    </Link>
  )
}
