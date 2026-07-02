import { render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import { describe, expect, it } from 'vitest'
import { HomePage } from './HomePage'

describe('HomePage', () => {
  it('renders a premium checkout CTA for the Pro plan', () => {
    render(
      <MemoryRouter>
        <HomePage />
      </MemoryRouter>,
    )

    expect(screen.getByText(/free tier first, premium upgrades after traction/i)).toBeInTheDocument()
    expect(screen.getByRole('link', { name: /start pro/i })).toBeInTheDocument()
  })
})
