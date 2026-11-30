import { describe, it, expect } from 'vitest'
import { render, screen, within } from '@testing-library/react'
import { Experience } from './Experience'
import { experience } from '@/content'

const bulletsOf = (description: string) => description.split('\n').filter(Boolean)

describe('Experience', () => {
  it('is a labelled section the nav can link to', () => {
    render(<Experience />)
    expect(screen.getByRole('region', { name: /experience/i })).toHaveAttribute('id', 'experience')
  })

  it('shows title, company and dates for every job', () => {
    render(<Experience />)
    for (const job of experience) {
      const card = screen.getByTestId(`experience-${job.id}`)
      expect(within(card).getByRole('heading', { name: job.title })).toBeInTheDocument()
      expect(card).toHaveTextContent(job.company)
      expect(card).toHaveTextContent(job.duration)
    }
  })

  it('renders every bullet of every job', () => {
    render(<Experience />)
    for (const job of experience) {
      const card = screen.getByTestId(`experience-${job.id}`)
      expect(within(card).getAllByRole('listitem', { hidden: true }).length).toBeGreaterThanOrEqual(
        bulletsOf(job.description).length
      )
    }
  })

  it('keeps the first four bullets open and tucks the rest behind a disclosure', () => {
    render(<Experience />)
    const long = experience.find((job) => bulletsOf(job.description).length > 5)!
    const card = screen.getByTestId(`experience-${long.id}`)
    const more = card.querySelector('details')!
    const hiddenCount = bulletsOf(long.description).length - 4

    expect(more).not.toHaveAttribute('open')
    expect(more.querySelector('summary')).toHaveTextContent(`${hiddenCount} more`)
    expect(more.querySelectorAll('li')).toHaveLength(hiddenCount)
    expect(card.querySelector('ul')!.children).toHaveLength(4) // first list = open bullets
  })

  it('bolds the lead-in of each bullet', () => {
    render(<Experience />)
    const job = experience[0]
    const lead = /^\*\*(.+?)\*\*/.exec(bulletsOf(job.description)[0])![1]
    const card = screen.getByTestId(`experience-${job.id}`)
    expect(within(card).getByText(lead).tagName).toBe('STRONG')
  })

  it('tags each job with its technologies', () => {
    render(<Experience />)
    const job = experience.find((j) => j.technologies.length > 0)!
    const tags = within(screen.getByTestId(`experience-${job.id}`)).getByRole('list', {
      name: /technologies/i
    })
    expect(tags).toHaveTextContent(job.technologies[0])
  })
})
