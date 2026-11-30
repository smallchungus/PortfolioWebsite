# ADR-017: Recruiter-First Layout and Content Sources

## Status

Accepted (November 2026). Extends ADR-001 and ADR-005; updates the section list in ADR-002 and the nav items in ADR-015.

## Context

A resume template change made the sync parser drop every bullet, every project and the role line. The sync still reported success, so the live site showed an empty Projects section and experience cards with titles only. Separately, the page opened with a typing animation and buried experience under skills, which works against a reader who skims for a few seconds.

## Decision

- **Order for a skim**: Hero, Experience, Projects, Skills & Education, Contact.
- **Hero states facts**: static role, one summary line with numbers, availability, location, and Resume / Email / LinkedIn / GitHub links. No typing animation.
- **Experience bullets**: the resume's bold lead-in is kept and rendered bold; four bullets show, the rest sit behind a native disclosure.
- **Resume is the source for experience, skills, education and role.** It syncs through Notion on every push to the resume repo.
- **Projects are curated in the repo**, not synced. The resume may drop its Projects section for space; the site should not.
- **A bad sync must fail loudly.** The sync refuses to write when it parses no bullets or no role, and the build falls back to committed content when synced content fails validation.
- **No scheduled sync.** GitHub disables scheduled workflows in inactive repos, which disables the push trigger with them.
- **Prerendered HTML is hydrated**, so content above the fold never fades out and back in.
- **Neutral palette, one accent.** Greys are zinc; blue is used for links only. Dark mode follows the system until the visitor chooses.

## Consequences

**Positive:**

- A template change can no longer blank the live site.
- The first screen answers who, what, where and how to get in touch.
- Site and PDF cannot disagree on experience, skills or education.

**Negative:**

- Projects need a code change to update.
- The hero summary and availability line are site-only copy and can drift from the resume.
- The parser stays coupled to the resume template's commands.
