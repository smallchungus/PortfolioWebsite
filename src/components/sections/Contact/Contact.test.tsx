import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import { Contact } from './Contact'
import { contactInfo, RESUME_PATH } from '@/content'

describe('Contact', () => {
  it('is a labelled section the nav can link to', () => {
    render(<Contact />)
    expect(screen.getByRole('region', { name: /contact/i })).toHaveAttribute('id', 'contact')
  })

  it('says what kind of roles Will is open to', () => {
    render(<Contact />)
    expect(screen.getByText(/open to .* roles/i)).toBeInTheDocument()
  })

  it('offers the contact form', () => {
    render(<Contact />)
    expect(screen.getByLabelText('Name')).toBeInTheDocument()
    expect(screen.getByLabelText('Email')).toBeInTheDocument()
    expect(screen.getByLabelText('Message')).toBeInTheDocument()
    expect(screen.getByRole('button', { name: /send message/i })).toBeInTheDocument()
  })

  it('offers direct links as an alternative to the form', () => {
    render(<Contact />)
    expect(screen.getByRole('link', { name: /email/i })).toHaveAttribute(
      'href',
      `mailto:${contactInfo.email}`
    )
    expect(screen.getByRole('link', { name: /linkedin/i })).toHaveAttribute('href', contactInfo.linkedin)
    expect(screen.getByRole('link', { name: /github/i })).toHaveAttribute('href', contactInfo.github)
    expect(screen.getByRole('link', { name: /resume/i })).toHaveAttribute('href', RESUME_PATH)
  })
})
