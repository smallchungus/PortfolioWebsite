import { Section } from '../../ui/Section'
import { TagList } from '../../ui/TagList'
import { BulletedDescription } from '../../ui/BulletedDescription'
import { projects } from '@/content'

// Label each link by what it opens, most useful first.
const LINK_LABELS = [
  ['writeup', 'Read the writeup'],
  ['live', 'Live demo'],
  ['github', 'Source on GitHub'],
] as const

export const Projects = () => (
  <Section id='projects' number='02' title='Projects'>
    <div className='space-y-8'>
      {projects.map(project => (
        <article
          key={project.id}
          data-testid={`project-card-${project.id}`}
          className='overflow-hidden rounded-xl border border-gray-200 dark:border-gray-800'
        >
          {project.image && (
            // Charts are drawn on white, so the frame stays white in dark mode.
            <img
              src={project.image}
              alt={project.imageAlt ?? `${project.title} screenshot`}
              loading='lazy'
              className='max-h-80 w-full border-b border-gray-200 bg-white object-contain dark:border-gray-800'
            />
          )}

          <div className='p-6'>
            {project.context && (
              <p className='mb-1 font-mono text-sm text-gray-500 dark:text-gray-400'>
                {project.context}
              </p>
            )}
            <h3 className='text-lg font-semibold tracking-tight'>
              {project.title}
            </h3>
            <p className='mt-2 leading-relaxed text-gray-700 dark:text-gray-300'>
              {project.description}
            </p>
            {project.impact && (
              <BulletedDescription
                text={project.impact}
                className='mt-4 text-gray-700 dark:text-gray-300'
              />
            )}

            <TagList
              label={`Technologies used in ${project.title}`}
              items={project.technologies}
              className='mt-5'
            />

            {project.links && (
              <div
                data-testid='project-links'
                className='mt-6 flex flex-wrap gap-x-6 gap-y-2'
              >
                {LINK_LABELS.map(([kind, label]) => {
                  const href = project.links?.[kind]
                  if (!href) return null
                  const external = href.startsWith('http')
                  return (
                    <a
                      key={kind}
                      href={href}
                      className='link'
                      {...(external && {
                        target: '_blank',
                        rel: 'noopener noreferrer',
                      })}
                    >
                      {label}{' '}
                      <span aria-hidden='true'>{external ? '↗' : '→'}</span>
                    </a>
                  )
                })}
              </div>
            )}
          </div>
        </article>
      ))}
    </div>
  </Section>
)
