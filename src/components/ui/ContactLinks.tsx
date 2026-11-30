import { contactInfo, RESUME_PATH } from '@/content'
import { DocumentIcon, GitHubIcon, LinkedInIcon, MailIcon } from './icons'

const external = { target: '_blank', rel: 'noopener noreferrer' }

/** Resume, email, LinkedIn, GitHub: the four ways to act on the page. */
export const ContactLinks = ({ className = '' }: { className?: string }) => (
  <div className={`flex flex-wrap gap-3 ${className}`.trim()}>
    <a href={RESUME_PATH} className="btn btn-primary" {...external}>
      <DocumentIcon />
      Resume
    </a>
    <a href={`mailto:${contactInfo.email}`} className="btn btn-secondary">
      <MailIcon />
      Email
    </a>
    <a href={contactInfo.linkedin} className="btn btn-secondary" {...external}>
      <LinkedInIcon />
      LinkedIn
    </a>
    <a href={contactInfo.github} className="btn btn-secondary" {...external}>
      <GitHubIcon />
      GitHub
    </a>
  </div>
)
