import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest'
import { render, screen, fireEvent, cleanup } from '@testing-library/react'
import { Navigation } from './Navigation'
import { RESUME_PATH } from '@/content'

Object.defineProperty(window, 'scrollTo', { value: vi.fn(), writable: true })

const addSection = (id: string, top: number, bottom: number) => {
  const el = document.createElement('div')
  el.id = id
  el.getBoundingClientRect = vi.fn(() => ({ top, bottom }) as DOMRect)
  document.body.appendChild(el)
}

describe('Navigation', () => {
  beforeEach(() => vi.clearAllMocks())

  afterEach(() => {
    cleanup()
    document.querySelectorAll('[id]').forEach((el) => el.remove())
  })

  it('links to every section in page order', () => {
    render(<Navigation />)
    const hrefs = ['Experience', 'Projects', 'Skills', 'Contact'].map((name) =>
      screen.getByRole('link', { name }).getAttribute('href')
    )
    expect(hrefs).toEqual(['#experience', '#projects', '#skills', '#contact'])
  })

  it('keeps the resume one click away from anywhere on the page', () => {
    render(<Navigation />)
    expect(screen.getByRole('link', { name: /resume/i })).toHaveAttribute('href', RESUME_PATH)
  })

  it('scrolls to the top when the name is clicked', () => {
    render(<Navigation />)
    fireEvent.click(screen.getByRole('link', { name: 'Will Chen' }))
    expect(window.scrollTo).toHaveBeenCalledWith({ top: 0, behavior: 'smooth' })
  })

  it('marks the section under the header as current while scrolling', () => {
    addSection('experience', -100, 50)
    addSection('projects', 50, 400)
    render(<Navigation />)
    fireEvent.scroll(window)

    expect(screen.getByRole('link', { name: 'Projects' })).toHaveAttribute('aria-current', 'true')
    expect(screen.getByRole('link', { name: 'Experience' })).not.toHaveAttribute('aria-current')
  })

  describe('on small screens', () => {
    it('has a menu button that starts collapsed', () => {
      render(<Navigation />)
      expect(screen.getByRole('button', { name: /menu/i })).toHaveAttribute('aria-expanded', 'false')
    })

    it('opens the section links from the menu button', () => {
      render(<Navigation />)
      const button = screen.getByRole('button', { name: /menu/i })
      fireEvent.click(button)

      expect(button).toHaveAttribute('aria-expanded', 'true')
      expect(document.getElementById(button.getAttribute('aria-controls')!)).not.toHaveClass('hidden')
    })

    it('closes the menu again after a link is chosen', () => {
      render(<Navigation />)
      const button = screen.getByRole('button', { name: /menu/i })
      fireEvent.click(button)
      fireEvent.click(screen.getByRole('link', { name: 'Projects' }))

      expect(button).toHaveAttribute('aria-expanded', 'false')
    })
  })
})
