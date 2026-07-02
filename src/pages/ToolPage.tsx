import { useState } from 'react'
import { useParams } from 'react-router-dom'
import { SEOHead } from '../components/SEOHead'
import { tools } from '../data/tools'

type ToolPageProps = {
  onUsageLog: (toolTitle: string) => void
}

export function ToolPage({ onUsageLog }: ToolPageProps) {
  const { slug } = useParams()
  const tool = tools.find((item) => item.slug === slug)
  const [input, setInput] = useState('')
  const [result, setResult] = useState('Your output will appear here.')

  if (!tool) {
    return null
  }

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    let nextResult = ''

    switch (tool.slug) {
      case 'resume-analyzer': {
        const score = Math.min(100, 60 + (input.length % 20) * 2)
        nextResult = `Role-fit score: ${score}/100\nStrengths: clear ownership, measurable impact, and strong positioning.\nNext step: add one quantifiable result per bullet.`
        break
      }
      case 'cover-letter': {
        nextResult = `Hi there,\n\nI am excited to apply for the ${input || 'role'} position. My background aligns with the mission, and I would bring a practical, product-minded approach to delivery.\n\nBest,\nApex Founder`
        break
      }
      case 'json-formatter': {
        try {
          const parsed = JSON.parse(input)
          nextResult = JSON.stringify(parsed, null, 2)
        } catch {
          nextResult = 'That input is not valid JSON. Please paste a JSON payload and try again.'
        }
        break
      }
      case 'password-generator': {
        const alphabet = 'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$%'
        const generated = Array.from({ length: 16 }, () => alphabet[Math.floor(Math.random() * alphabet.length)]).join('')
        nextResult = generated
        break
      }
      case 'qr-generator': {
        nextResult = `QR-ready payload: ${input || 'https://apextools.ai'}`
        break
      }
      case 'markdown-converter': {
        nextResult = input
          .replace(/^### (.*)$/gm, '<h3>$1</h3>')
          .replace(/^## (.*)$/gm, '<h2>$1</h2>')
          .replace(/^# (.*)$/gm, '<h1>$1</h1>')
          .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
          .replace(/^- (.*)$/gm, '<li>$1</li>')
        break
      }
      default:
        nextResult = 'Tool is ready for your next move.'
    }

    setResult(nextResult)
    onUsageLog(tool.title)
  }

  return (
    <section className="page-card tool-page">
      <SEOHead title={tool.title} description={tool.description} />
      <div className="section-heading">
        <span className="chip">{tool.category}</span>
        <h1>{tool.title}</h1>
        <p>{tool.description}</p>
      </div>
      <form className="tool-form" onSubmit={handleSubmit}>
        <label>
          <span>{tool.slug === 'qr-generator' ? 'Link or text' : tool.slug === 'json-formatter' ? 'JSON payload' : tool.slug === 'markdown-converter' ? 'Markdown content' : 'Your input'}</span>
          <textarea value={input} onChange={(event) => setInput(event.target.value)} placeholder={tool.slug === 'resume-analyzer' ? 'Paste your resume summary here...' : tool.slug === 'cover-letter' ? 'Team Lead, SaaS, 6 years in growth...' : 'Start typing...'} />
        </label>
        <button className="primary-button" type="submit">
          Run tool
        </button>
      </form>
      <div className="panel-box">
        <h3>Output</h3>
        {tool.slug === 'qr-generator' && input ? (
          <img className="qr-preview" src={`https://api.qrserver.com/v1/create-qr-code/?size=220x220&data=${encodeURIComponent(input)}`} alt="Generated QR code" />
        ) : null}
        <pre>{result}</pre>
      </div>
    </section>
  )
}
