import { Section } from '../../ui/Section'
import { ContactLinks } from '../../ui/ContactLinks'
import { ContactForm } from '../../ui/ContactForm'
import { AVAILABILITY } from '@/content'

export const Contact = () => (
  <Section id="contact" number="04" title="Contact">
    <p className="max-w-2xl text-lg leading-relaxed text-gray-700 dark:text-gray-300">
      {AVAILABILITY}. The form below goes straight to my inbox, or reach me directly.
    </p>
    <ContactLinks className="mt-6" />
    <div className="mt-10 max-w-xl">
      <ContactForm />
    </div>
  </Section>
)
