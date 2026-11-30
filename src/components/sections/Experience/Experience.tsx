import { Section } from '../../ui/Section'
import { TagList } from '../../ui/TagList'
import { BulletedDescription } from '../../ui/BulletedDescription'
import { experience } from '@/content'

// Bullets shown before the "Show more" disclosure.
const OPEN_BULLETS = 4

export const Experience = () => (
  <Section id="experience" number="01" title="Experience">
    <div className="space-y-14">
      {experience.map((job) => {
        const bullets = job.description.split('\n').filter(Boolean)
        // Only collapse when that hides at least two bullets.
        const cut = bullets.length > OPEN_BULLETS + 1 ? OPEN_BULLETS : bullets.length
        const rest = bullets.slice(cut)

        return (
          <article key={job.id} data-testid={`experience-${job.id}`}>
            <header className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
              <div>
                <h3 className="text-lg font-semibold tracking-tight">{job.title}</h3>
                <p className="text-gray-600 dark:text-gray-400">{job.company}</p>
              </div>
              <p className="font-mono text-sm text-gray-500 dark:text-gray-400">{job.duration}</p>
            </header>

            <div className="mt-4 leading-relaxed text-gray-700 dark:text-gray-300">
              <BulletedDescription text={bullets.slice(0, cut).join('\n')} />
              {rest.length > 0 && (
                <details className="group mt-2">
                  <summary className="link w-fit cursor-pointer py-1 text-sm">
                    <span className="group-open:hidden">Show {rest.length} more</span>
                    <span className="hidden group-open:inline">Show fewer</span>
                  </summary>
                  <BulletedDescription text={rest.join('\n')} className="mt-2" />
                </details>
              )}
            </div>

            {job.technologies.length > 0 && (
              <TagList
                label={`Technologies used at ${job.company}`}
                items={job.technologies}
                className="mt-5"
              />
            )}
          </article>
        )
      })}
    </div>
  </Section>
)
