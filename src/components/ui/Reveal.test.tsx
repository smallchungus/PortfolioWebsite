import { describe, it, expect, vi, afterEach } from 'vitest'
import { render, screen, act } from '@testing-library/react'
import { Reveal } from './Reveal'

describe('Reveal', () => {
  afterEach(() => vi.unstubAllGlobals())

  it('shows content as soon as any part of it scrolls into view', () => {
    // A ratio threshold can never be met by a block several screens tall
    // (a whole section on a phone), which would leave it invisible forever.
    let options: IntersectionObserverInit | undefined
    let notify: IntersectionObserverCallback = () => {}
    vi.stubGlobal(
      'IntersectionObserver',
      class {
        constructor(cb: IntersectionObserverCallback, opts?: IntersectionObserverInit) {
          notify = cb
          options = opts
        }
        observe() {}
        disconnect() {}
      }
    )

    render(<Reveal>content</Reveal>)
    expect(screen.getByTestId('reveal')).toHaveClass('opacity-0')
    expect(options?.threshold).toBe(0)

    act(() =>
      notify([{ isIntersecting: true } as IntersectionObserverEntry], {} as IntersectionObserver)
    )
    expect(screen.getByTestId('reveal')).toHaveClass('opacity-100')
  })
})
