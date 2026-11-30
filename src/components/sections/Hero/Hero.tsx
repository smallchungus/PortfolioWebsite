import { Reveal } from '../../ui/Reveal'
import { TagList } from '../../ui/TagList'
import { ContactLinks } from '../../ui/ContactLinks'
import { heroContent, contactInfo, AVAILABILITY, WORK_AUTHORIZATION } from '@/content'

export const Hero = () => {
  // First role is the headline; any others (e.g. a degree in progress) join the facts line.
  const [role, ...otherRoles] = heroContent.roles
  const facts = [contactInfo.location, ...otherRoles, WORK_AUTHORIZATION]

  return (
    <section aria-label="Introduction" className="relative isolate overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(50rem_26rem_at_15%_-10%,rgba(37,99,235,0.12),transparent)]"
      />
      <div className="mx-auto max-w-5xl px-6 pb-16 pt-16 md:pb-24 md:pt-28">
        <Reveal>
          <p className="inline-flex items-center gap-2 rounded-full border border-gray-200 bg-white/60 px-3 py-1 text-sm text-gray-700 dark:border-gray-800 dark:bg-gray-900/60 dark:text-gray-300">
            <span aria-hidden="true" className="h-2 w-2 rounded-full bg-emerald-500" />
            {AVAILABILITY}
          </p>

          <h1 className="mt-6 text-5xl font-semibold tracking-tight md:text-7xl">Will Chen</h1>
          <p
            data-testid="hero-role"
            className="mt-3 text-2xl tracking-tight text-gray-500 dark:text-gray-400 md:text-3xl"
          >
            {role}
          </p>

          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-gray-700 dark:text-gray-300">
            {heroContent.description}
          </p>
          <p
            data-testid="hero-facts"
            className="mt-4 font-mono text-sm text-gray-500 dark:text-gray-400"
          >
            {facts.join(' · ')}
          </p>

          <ContactLinks className="mt-8" />
          <TagList label="Core stack" items={heroContent.techStack} className="mt-8" />
        </Reveal>
      </div>
    </section>
  )
}
