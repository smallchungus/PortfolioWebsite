# Project Architecture

## Overview

A single prerendered page built with React, TypeScript and Tailwind CSS, deployed on Vercel. Most content is parsed from a LaTeX resume kept in a separate repo.

## Content flow

- **Resume repo push** sends a `repository_dispatch` to this repo.
- **Sync from Resume** parses `main.tex` and rewrites a Notion database. It stops if it parses no bullets or no role.
- **Sync Resume PDF** compiles the PDF and commits it to `public/`.
- **Build** reads Notion, validates with zod, and falls back to committed content if validation fails or credentials are missing.
- **Prerender** renders the app to static HTML after the build; the browser hydrates it.
- **Projects** skip all of this: they are curated in `src/content/projects.ts`.

## Structure

- `src/components/sections`: Hero, Experience, Projects, Skills, Contact
- `src/components/common`: Navigation, ThemeToggle, Favicon, ScrollProgress
- `src/components/ui`: Section, TagList, ContactLinks, BulletedDescription, ContactForm, Reveal
- `src/content`: synced content, fallback content, curated projects, site-only copy
- `src/lib/notion`: content schema and the Notion-to-content transform
- `src/hooks`: theme, scroll reveal, section title
- `scripts`: resume parser, Notion sync, content fetch, prerender
- `api/contact.ts`: contact form edge function (Resend)
- `public/projects`: standalone project writeups

## Component guidelines

- One component per file with its test next to it
- Sections share the `Section` wrapper: heading in a left rail, content on the right
- Local state only; no state library and no context

## Theme

- The `dark` class on `<html>` is the source of truth
- An inline script sets it before first paint: a stored choice wins, otherwise the system setting
- Only an explicit toggle is stored

## Testing

- Vitest and React Testing Library, tests written before the code
- Tests assert behaviour and content, not class names
- The resume parser is tested against a trimmed copy of the real template

## CI/CD

- **Flow**: feature branch, pull request to `dev`, auto-merge to `main`, Vercel deploy
- **Gates**: type check, lint, tests, build, `npm audit` on production dependencies

## Decisions

See `docs/adr/` for the reasoning behind these choices. ADR-017 covers the current layout and content sources.
