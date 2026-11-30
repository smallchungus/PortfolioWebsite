import type { ReactNode } from 'react'
import { Reveal } from './Reveal'

interface SectionProps {
  /** Anchor target for the nav, e.g. "experience". */
  id: string
  /** Two-digit marker shown above the title, e.g. "01". */
  number: string
  title: string
  children: ReactNode
}

/** Page section: title in a left rail on desktop, stacked above on mobile. */
export const Section = ({ id, number, title, children }: SectionProps) => (
  <section
    id={id}
    aria-labelledby={`${id}-heading`}
    className="scroll-mt-16 border-t border-gray-200 dark:border-gray-800"
  >
    <div className="mx-auto max-w-5xl px-6 py-16 md:grid md:grid-cols-[11rem_1fr] md:gap-12 md:py-24">
      <h2
        id={`${id}-heading`}
        className="mb-8 text-2xl font-semibold tracking-tight md:sticky md:top-24 md:mb-0 md:self-start md:text-xl"
      >
        <span
          aria-hidden="true"
          className="mb-1 block font-mono text-sm font-normal text-gray-400 dark:text-gray-500"
        >
          {number}
        </span>
        {title}
      </h2>
      <Reveal>{children}</Reveal>
    </div>
  </section>
)
