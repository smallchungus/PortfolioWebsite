import { Section } from '../../ui/Section'
import { TagList } from '../../ui/TagList'
import { skills, education } from '@/content'

const subheading = 'text-sm font-medium text-gray-500 dark:text-gray-400'

export const Skills = () => (
  <Section id="skills" number="03" title="Skills & Education">
    <div className="space-y-6">
      {Object.entries(skills).map(([category, items]) => (
        <div key={category}>
          <h3 className={subheading}>{category}</h3>
          <TagList label={category} items={items} className="mt-2" />
        </div>
      ))}
    </div>

    <h3 className={`mt-12 ${subheading}`}>Education</h3>
    <ul className="mt-3 space-y-5">
      {education.map((edu) => (
        <li key={edu.id} data-testid={`education-${edu.id}`}>
          <p className="font-semibold">{edu.degree}</p>
          <p className="text-gray-600 dark:text-gray-400">{edu.institution}</p>
          <p className="mt-1 font-mono text-sm text-gray-500 dark:text-gray-400">
            {[edu.duration, edu.status].filter(Boolean).join(' · ')}
          </p>
        </li>
      ))}
    </ul>
  </Section>
)
