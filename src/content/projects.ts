import type { Project } from '@/lib/notion/schemas'

// Curated here on purpose. Everything else on the site syncs from the resume,
// but the resume has no Projects section, and a resume edit should never be
// able to empty this list.
export const projects: Project[] = [
  {
    id: 'disttaskqueue',
    title: 'DistTaskQueue',
    description:
      'A distributed task queue hand-rolled in Go on raw Redis and Postgres, with no Celery, Asynq or SQS. It runs in production on a single-node k3s cluster, backing up every email in my inbox to Google Drive as a PDF.',
    impact: [
      '**5,000 jobs in 5.8 s** across 4 workers in a full-pipeline load test',
      '**21 s from crash to done** when a worker is SIGKILLed mid-job',
      '**1 to 5 replicas in about 30 s** when 1,000 jobs flood the queue'
    ].join('\n'),
    technologies: ['Go', 'Redis', 'PostgreSQL', 'k3s', 'KEDA', 'Grafana'],
    image: '/projects/dtq-flood.png',
    imageAlt:
      'Chart of a 1,000-job flood: queue depth drains to zero in about a minute while worker replicas scale from 1 to 5',
    links: {
      writeup: '/projects/disttaskqueue.html',
      live: 'https://dtq.willchennn.com/',
      github: 'https://github.com/smallchungus/DistTaskQueue'
    },
    featured: true
  },
  {
    id: 'portfolio-website',
    title: 'This site',
    description:
      'Experience, skills and education here are parsed from my LaTeX resume and synced automatically, so the site and the PDF never disagree. Pages are prerendered at build time and the contact form runs on a serverless function.',
    technologies: ['React', 'TypeScript', 'Tailwind CSS', 'Vite', 'Vercel'],
    links: {
      github: 'https://github.com/smallchungus/PortfolioWebsite'
    },
    featured: true
  }
]
