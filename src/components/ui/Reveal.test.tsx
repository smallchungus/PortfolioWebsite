import { describe, it, expect, vi, afterEach } from 'vitest'
import { render, screen, act } from '@testing-library/react'
import { renderToString } from 'react-dom/server'
import { Reveal } from './Reveal'

// Captures what Reveal hands to IntersectionObserver so tests can drive it.
const stubObserver = () => {
  const seen: { options?: IntersectionObserverInit; notify: IntersectionObserverCallback } = {
    notify: () => {}
  }
  vi.stubGlobal(
    'IntersectionObserver',
    class {
      constructor(cb: IntersectionObserverCallback, opts?: IntersectionObserverInit) {
        seen.notify = cb
        seen.options = opts
      }
      observe() {}
      disconnect() {}
    }
  )
  return seen
}

const placeAt = (top: number) =>
  vi.spyOn(HTMLElement.prototype, 'getBoundingClientRect').mockReturnValue({ top } as DOMRect)

describe('Reveal', () => {
  afterEach(() => {
    vi.unstubAllGlobals()
    vi.restoreAllMocks()
  })

  it('is visible in prerendered HTML, so the first client render matches it', () => {
    stubObserver()
    expect(renderToString(<Reveal>content</Reveal>)).toContain('opacity-100')
  })

  it('never hides content that is already on screen at load', () => {
    stubObserver()
    placeAt(100)
    render(<Reveal>content</Reveal>)
    expect(screen.getByTestId('reveal')).toHaveClass('opacity-100')
  })

  it('hides content below the fold, then shows it once any part scrolls into view', () => {
    const observer = stubObserver()
    placeAt(window.innerHeight + 500)
    render(<Reveal>content</Reveal>)
    expect(screen.getByTestId('reveal')).toHaveClass('opacity-0')
    // A ratio threshold can never be met by a block several screens tall
    // (a whole section on a phone), which would leave it invisible forever.
    expect(observer.options?.threshold).toBe(0)

    act(() =>
      observer.notify(
        [{ isIntersecting: true } as IntersectionObserverEntry],
        {} as IntersectionObserver
      )
    )
    expect(screen.getByTestId('reveal')).toHaveClass('opacity-100')
  })
})
