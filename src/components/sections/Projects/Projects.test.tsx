import { describe, it, expect } from 'vitest'
import { render, screen, within } from '@testing-library/react'
import { Projects } from './Projects'
import { projects } from '@/content'

const card = (id: string) => screen.getByTestId(`project-card-${id}`)

describe('Projects', () => {
  it('is a labelled section the nav can link to', () => {
    render(<Projects />)
    expect(screen.getByRole('region', { name: /projects/i })).toHaveAttribute('id', 'projects')
  })

  it('always has projects to show (they are curated in the repo, not synced)', () => {
    expect(projects.length).toBeGreaterThan(0)
  })

  it('shows title, description and technologies for every project', () => {
    render(<Projects />)
    for (const project of projects) {
      const el = card(project.id)
      expect(within(el).getByRole('heading', { name: project.title })).toBeInTheDocument()
      expect(el).toHaveTextContent(project.description)
      for (const tech of project.technologies) expect(el).toHaveTextContent(tech)
    }
  })

  it('shows the measured results when a project has them', () => {
    render(<Projects />)
    const withImpact = projects.find((p) => p.impact)!
    const firstLine = withImpact.impact!.split('\n')[0].replace(/\*\*/g, '')
    expect(card(withImpact.id)).toHaveTextContent(firstLine)
  })

  it('says where a work project was built', () => {
    render(<Projects />)
    const work = projects.filter((p) => p.context)
    expect(work.length).toBeGreaterThan(0)
    for (const project of work) {
      expect(card(project.id)).toHaveTextContent(project.context!)
    }
  })

  it('leaves out the link row when a project has no links', () => {
    render(<Projects />)
    const unlinked = projects.find((p) => !p.links)!
    expect(within(card(unlinked.id)).queryAllByRole('link')).toHaveLength(0)
    expect(card(unlinked.id).querySelector('[data-testid="project-links"]')).toBeNull()
  })

  it('shows a screenshot when a project has one', () => {
    render(<Projects />)
    const withImage = projects.find((p) => p.image)!
    expect(within(card(withImage.id)).getByRole('img')).toHaveAttribute('src', withImage.image)
  })

  it('labels each link by what it opens', () => {
    render(<Projects />)
    const dtq = projects.find((p) => p.links?.writeup)!
    const el = within(card(dtq.id))
    expect(el.getByRole('link', { name: /writeup/i })).toHaveAttribute('href', dtq.links!.writeup)
    expect(el.getByRole('link', { name: /live demo/i })).toHaveAttribute('href', dtq.links!.live)
    expect(el.getByRole('link', { name: /source/i })).toHaveAttribute('href', dtq.links!.github)
  })

  it('opens external links in a new tab safely', () => {
    render(<Projects />)
    for (const link of screen.getAllByRole('link')) {
      if (!link.getAttribute('href')!.startsWith('http')) continue
      expect(link).toHaveAttribute('target', '_blank')
      expect(link).toHaveAttribute('rel', 'noopener noreferrer')
    }
  })
})
