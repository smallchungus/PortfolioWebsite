interface BulletedDescriptionProps {
  text: string
  className?: string
}

// "**Lead-in** rest of the line": the resume parser marks each bullet's bold
// lead-in this way (see scripts/lib/parse-resume-tex.ts).
const renderLine = (line: string) => {
  const lead = /^\*\*(.+?)\*\*\s*(.*)$/.exec(line)
  if (!lead) return line
  return (
    <>
      <strong className="font-semibold text-gray-900 dark:text-white">{lead[1]}</strong>{' '}
      {lead[2]}
    </>
  )
}

/**
 * Renders a newline-separated string as a bulleted list when there are
 * multiple lines, or as a single paragraph otherwise.
 */
export const BulletedDescription = ({ text, className = '' }: BulletedDescriptionProps) => {
  const lines = text
    .split('\n')
    .map((l) => l.trim())
    .filter(Boolean)

  if (lines.length <= 1) {
    return <p className={className}>{renderLine(lines[0] ?? '')}</p>
  }

  return (
    <ul className={`list-disc space-y-2 pl-5 marker:text-gray-400 ${className}`.trim()}>
      {lines.map((line, idx) => (
        <li key={idx}>{renderLine(line)}</li>
      ))}
    </ul>
  )
}
