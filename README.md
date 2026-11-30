# willchennn.com

[![Website](https://img.shields.io/website?url=https://willchennn.com&label=willchennn.com)](https://willchennn.com)
[![Deployment](https://img.shields.io/github/deployments/smallchungus/PortfolioWebsite/production?label=deployment&logo=vercel)](https://github.com/smallchungus/PortfolioWebsite/deployments)
[![CI/CD](https://github.com/smallchungus/PortfolioWebsite/workflows/CI/CD%20Pipeline/badge.svg)](https://github.com/smallchungus/PortfolioWebsite/actions)

Source for my portfolio at [willchennn.com](https://willchennn.com). It is one prerendered page whose experience, skills and education are parsed from my LaTeX resume, so the site and the PDF cannot disagree.

## How content gets onto the page

1. I push `main.tex` to the [resume repo](https://github.com/smallchungus/WillChen_Resume03_09_DE). That repo sends a `repository_dispatch` here.
2. **Sync from Resume** parses the LaTeX ([parse-resume-tex.ts](scripts/lib/parse-resume-tex.ts)) and rewrites a Notion database. It refuses to write if it parsed no bullets or no role, because a template change once blanked the live site that way.
3. **Sync Resume PDF** compiles the PDF and commits it to `public/`.
4. The build ([fetch-notion-content.ts](scripts/fetch-notion-content.ts)) reads the Notion rows and validates them with zod. If validation fails, it uses the content committed in [fallback-content.json](src/content/fallback-content.json).
5. [prerender.ts](scripts/prerender.ts) renders the app to static HTML, which the browser then hydrates.

Projects are the exception. They are curated in [projects.ts](src/content/projects.ts) and do not depend on the resume.

## Stack

- React 18, TypeScript, Tailwind CSS 3
- Vite 8, Vitest 5, React Testing Library
- Vercel for hosting, analytics, and the contact form's edge function ([api/contact.ts](api/contact.ts), sent through Resend)
- Notion as the content store between the resume and the build

## Running it

```bash
npm install
npm run dev        # dev server
npm test           # tests in watch mode
npm run validate   # type check, lint, tests and build, as CI runs them
```

No credentials are needed locally. Without `NOTION_API_KEY` and `NOTION_DATABASE_ID` the build uses the committed fallback content. See [.env.local.example](.env.local.example) to build against Notion.

## Layout

| Path                      | What lives there                                                               |
| ------------------------- | ------------------------------------------------------------------------------ |
| `src/components/sections` | Hero, Experience, Projects, Skills, Contact                                    |
| `src/components/common`   | Navigation, theme toggle, favicon, scroll progress                             |
| `src/components/ui`       | Shared pieces: section wrapper, tag list, contact links, bullets, contact form |
| `src/content`             | Synced content, fallback content, curated projects                             |
| `src/lib/notion`          | Content schema and the Notion-to-content transform                             |
| `scripts`                 | Resume parser, Notion sync, content fetch, prerender                           |
| `api`                     | Contact form edge function                                                     |
| `public/projects`         | Standalone project writeups                                                    |

## Branches and deploys

Work happens on a feature branch and goes to `dev` by pull request. CI runs the type check, lint, tests, build and `npm audit`. When those pass on `dev`, a workflow merges `dev` into `main`, and Vercel deploys `main`.

## Decisions

The reasoning behind the design is in [docs/adr](docs/adr). [ADR-017](docs/adr/ADR-017-recruiter-first-layout-and-content-sources.md) covers the current layout and where each piece of content comes from. [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md) is the short version.
