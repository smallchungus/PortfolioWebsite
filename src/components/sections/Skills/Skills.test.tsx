import { describe, it, expect } from 'vitest'
import { render, screen, within } from '@testing-library/react'
import { Skills } from './Skills'
import { skills, education } from '@/content'

describe('Skills', () => {
  it('is a labelled section the nav can link to', () => {
    render(<Skills />)
    expect(screen.getByRole('region', { name: /skills/i })).toHaveAttribute('id', 'skills')
  })

  it('lists every skill under its category', () => {
    render(<Skills />)
    for (const [category, items] of Object.entries(skills)) {
      const list = screen.getByRole('list', { name: category })
      expect(within(list).getAllByRole('listitem').map((li) => li.textContent)).toEqual(items)
    }
  })

  it('shows each degree with its school, dates and status', () => {
    render(<Skills />)
    for (const edu of education) {
      const entry = screen.getByTestId(`education-${edu.id}`)
      expect(entry).toHaveTextContent(edu.degree)
      expect(entry).toHaveTextContent(edu.institution)
      expect(entry).toHaveTextContent(edu.duration)
      expect(entry).toHaveTextContent(edu.status)
    }
  })

  it('does not repeat the hero summary', () => {
    render(<Skills />)
    expect(screen.queryByText(/professional summary/i)).not.toBeInTheDocument()
  })
})
