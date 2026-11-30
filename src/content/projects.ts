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
      '**1 to 5 replicas in about 30 s** when 1,000 jobs flood the queue',
    ].join('\n'),
    technologies: ['Go', 'Redis', 'PostgreSQL', 'k3s', 'KEDA', 'Grafana'],
    image: '/projects/dtq-flood.png',
    imageAlt:
      'Chart of a 1,000-job flood: queue depth drains to zero in about a minute while worker replicas scale from 1 to 5',
    links: {
      writeup: '/projects/disttaskqueue.html',
      live: 'https://dtq.willchennn.com/',
      github: 'https://github.com/smallchungus/DistTaskQueue',
    },
    featured: true,
  },
  // Work case studies: every number here comes from the resume. Keep them in
  // step with it, and add nothing the resume does not already make public.
  {
    id: 'euri-ai-assistant',
    title: 'EURI AI Assistant',
    context: 'Rutgers University',
    description:
      'A natural-language-to-SQL and RAG chatbot over AWS Athena, adopted by 20 teams (500 to 1,000 internal users). It answers from datasets holding more than a billion PII-bearing healthcare rows, with guardrails on every query.',
    impact: [
      '**Guardrails before a query runs:** team-based PII tiers, sqlglot validation, read-only SQL enforcement, prompt sanitization and pre-execution cost checks',
      '**5 FastAPI endpoints on AWS ECS Fargate** behind an ALB: SQL generation, cost estimation, reviewed execution, query statistics and health checks',
      '**127 unit tests and 84 integration tests** covering auth, SQL injection, prompt injection and PII enforcement',
    ].join('\n'),
    technologies: [
      'Python',
      'FastAPI',
      'AWS Athena',
      'AWS ECS Fargate',
      'RAG',
      'sqlglot',
    ],
    featured: true,
  },
  {
    id: 'usda-data-platform',
    title: 'USDA analytics data platform',
    context: 'Viatrie (federal contract)',
    description:
      "The pipeline platform behind USDA's finance, program and executive dashboards: 150+ production pipelines in Python and AWS Glue, 50+ of which I built, serving 5,000 to 10,000 users.",
    impact: [
      '**Runtime cut 60% and deploys from 60 to 10 minutes** using AWS Lambda, Step Functions, partitioned Glue loads, Terraform and GitHub Actions',
      '**New-feed onboarding time cut 50%** with reusable pipeline templates, validation patterns and deployment standards',
      '**3 upstream schema changes caught in 6 months** by schema-drift and record-level validation protecting production dashboards',
    ].join('\n'),
    technologies: [
      'Python',
      'AWS Glue',
      'AWS Lambda',
      'Step Functions',
      'Terraform',
      'GitHub Actions',
      'Datadog',
    ],
    featured: true,
  },
  {
    id: 'portfolio-website',
    title: 'This site',
    description:
      'Experience, skills and education here are parsed from my LaTeX resume and synced automatically, so the site and the PDF never disagree. Pages are prerendered at build time and the contact form runs on a serverless function.',
    technologies: ['React', 'TypeScript', 'Tailwind CSS', 'Vite', 'Vercel'],
    links: {
      github: 'https://github.com/smallchungus/PortfolioWebsite',
    },
    featured: true,
  },
]
