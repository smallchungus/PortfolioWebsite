import { useEffect, useRef, useState } from 'react'

interface UseInViewOptions {
  threshold?: number
  rootMargin?: string
  once?: boolean
}

export function useInView<T extends HTMLElement>({
  threshold = 0, // any pixel: a ratio is unreachable for blocks taller than the viewport
  rootMargin = '0px 0px -60px 0px',
  once = true
}: UseInViewOptions = {}) {
  const ref = useRef<T | null>(null)
  // Start "in view": that is what the prerendered HTML shows, so hydration
  // matches it, and it is the right answer when IntersectionObserver is
  // unavailable or reduced motion is preferred.
  const [inView, setInView] = useState(true)

  useEffect(() => {
    const element = ref.current
    if (
      !element ||
      typeof IntersectionObserver === 'undefined' ||
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
    ) {
      return
    }

    // Already on screen at load: leave it alone rather than flash it out and
    // back in. Only content below the fold gets the scroll-in treatment.
    if (element.getBoundingClientRect().top < window.innerHeight) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true)
          if (once) observer.disconnect()
        } else {
          setInView(false)
        }
      },
      { threshold, rootMargin }
    )

    setInView(false)
    observer.observe(element)
    return () => observer.disconnect()
  }, [threshold, rootMargin, once])

  return { ref, inView }
}
