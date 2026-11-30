import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import { BulletedDescription } from './BulletedDescription'

describe('BulletedDescription', () => {
  it('renders a single line as a paragraph', () => {
    render(<BulletedDescription text="Just one sentence." />)
    expect(screen.getByText('Just one sentence.').tagName).toBe('P')
    expect(screen.queryByRole('list')).not.toBeInTheDocument()
  })

  it('renders one bullet per line', () => {
    render(<BulletedDescription text={'First\nSecond\nThird'} />)
    expect(screen.getAllByRole('listitem')).toHaveLength(3)
  })

  it('bolds a **lead-in** and leaves the rest of the line plain', () => {
    render(
      <BulletedDescription text={'**Cut runtime 60%** using Step Functions\nPlain line'} />
    )
    const [first, second] = screen.getAllByRole('listitem')
    expect(first.querySelector('strong')).toHaveTextContent('Cut runtime 60%')
    expect(first).toHaveTextContent('Cut runtime 60% using Step Functions')
    expect(second.querySelector('strong')).toBeNull()
  })

  it('bolds a lead-in on a single-line description too', () => {
    render(<BulletedDescription text="**5,000 jobs in 5.8 s** across 4 workers" />)
    expect(screen.getByText('5,000 jobs in 5.8 s').tagName).toBe('STRONG')
  })
})
