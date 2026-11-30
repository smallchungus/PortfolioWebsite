interface TagListProps {
  /** Accessible name for the list, e.g. "Core stack". */
  label: string
  items: readonly string[]
  className?: string
}

export const TagList = ({ label, items, className = '' }: TagListProps) => (
  <ul aria-label={label} className={`flex flex-wrap gap-2 ${className}`.trim()}>
    {items.map((item) => (
      <li
        key={item}
        className="rounded-md border border-gray-200 bg-gray-50 px-2 py-0.5 font-mono text-xs text-gray-700 dark:border-gray-800 dark:bg-gray-900 dark:text-gray-300"
      >
        {item}
      </li>
    ))}
  </ul>
)
