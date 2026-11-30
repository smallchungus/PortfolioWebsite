import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import App from './App'

describe('App', () => {
  it('orders the page for a recruiter skim: experience, projects, skills, contact', () => {
    render(<App />)
    const ids = [...screen.getByRole('main').querySelectorAll('section[id]')].map((s) => s.id)
    expect(ids).toEqual(['experience', 'projects', 'skills', 'contact'])
  })

  it('has exactly one page heading', () => {
    render(<App />)
    expect(screen.getAllByRole('heading', { level: 1 })).toHaveLength(1)
  })
})
