import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import { Hero } from './Hero'
import { heroContent, contactInfo, RESUME_PATH } from '@/content'

describe('Hero', () => {
  it('leads with the name as the page heading', () => {
    render(<Hero />)
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('Will Chen')
  })

  it('states the current role as static text (no typing animation)', () => {
    render(<Hero />)
    expect(screen.getByTestId('hero-role')).toHaveTextContent(heroContent.roles[0])
  })

  it('shows the summary line with the headline numbers', () => {
    render(<Hero />)
    expect(screen.getByText(heroContent.description)).toBeInTheDocument()
  })

  it('says up front that Will is open to roles', () => {
    render(<Hero />)
    expect(screen.getByText(/open to .* roles/i)).toBeInTheDocument()
  })

  it('shows location and work authorization', () => {
    render(<Hero />)
    const facts = screen.getByTestId('hero-facts')
    expect(facts).toHaveTextContent(contactInfo.location)
    expect(facts).toHaveTextContent(/no sponsorship/i)
  })

  it('lists any further roles (such as the degree in progress) with the facts', () => {
    render(<Hero />)
    const facts = screen.getByTestId('hero-facts')
    for (const role of heroContent.roles.slice(1)) {
      expect(facts).toHaveTextContent(role)
    }
  })

  it('puts resume, email, LinkedIn and GitHub one click away', () => {
    render(<Hero />)
    expect(screen.getByRole('link', { name: /resume/i })).toHaveAttribute('href', RESUME_PATH)
    expect(screen.getByRole('link', { name: /email/i })).toHaveAttribute(
      'href',
      `mailto:${contactInfo.email}`
    )
    expect(screen.getByRole('link', { name: /linkedin/i })).toHaveAttribute('href', contactInfo.linkedin)
    expect(screen.getByRole('link', { name: /github/i })).toHaveAttribute('href', contactInfo.github)
  })

  it('lists the core stack', () => {
    render(<Hero />)
    const stack = screen.getByRole('list', { name: /core stack/i })
    for (const tech of heroContent.techStack) {
      expect(stack).toHaveTextContent(tech)
    }
  })
})
