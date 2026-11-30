import { describe, it, expect } from 'vitest'
import { parseResumeTex, assertSyncable } from './parse-resume-tex'

// Trimmed copy of the current resume template (one-argument \resumeItem,
// single-title header, no Projects section).
const header = (titleLine: string) => String.raw`
\begin{center}
    \textbf{\Huge \scshape William Chen} \\ \vspace{2pt}
    \textbf{${titleLine}} \\ \vspace{2pt}
    \small Jersey City, NJ 07302 $|$ \href{mailto:a@b.co}{\underline{a@b.co}} \\
    \small \textbf{U.S. Citizen - No Visa Sponsorship Required}
\end{center}`

const body = String.raw`
\section{Education}
  \resumeSubHeadingListStart
    \resumeSubheading
      {Georgia Institute of Technology}{Atlanta, GA}
      {Master of Science in Analytics (Data Science), GPA: 4.00}{January 2026 -- May 2027}
    \resumeSubheading
      {Rutgers University}{New Brunswick, NJ}
      {Bachelor of Arts in Computer Science and Psychology, GPA: 3.44}{May 2021}
  \resumeSubHeadingListEnd
\section{Experience}
\resumeSubHeadingListStart
  \resumeSubheading
    {Viatrie}{Arlington, VA}
    {Data Platform Engineer (Federal Contract)}{April 2024 -- March 2026}
    \resumeItemListStart
      \resumeItem{\textbf{Production API:} \textbf{5 FastAPI} endpoints deployed on \textbf{AWS ECS Fargate}}
      \resumeItem{\textbf{Enabled decisions involving \$100,000,000+} by delivering governed datasets, validating \textbf{\char` + '`' + String.raw`\~97,800,000} matches}
      \resumeItem{Plain bullet with no bold lead-in}
    \resumeItemListEnd
\resumeSubHeadingListEnd
\section{Technical Skills}
 \begin{itemize}[leftmargin=0.15in, label={}]
    \small{\item{
     \textbf{Languages \& Databases}{: Python, SQL} \\
     \textbf{Cloud \& Infrastructure}{: AWS Glue, Kafka}
    }}
 \end{itemize}
\end{document}`

const tex = header('Data Platform Engineer') + body
const NOW = new Date('2026-11-30')

const parse = (source = tex, now = NOW) => parseResumeTex(source, now)
const experience = (source?: string) =>
  parse(source).filter((r) => r.section === 'experience')
const hero = (source?: string, now?: Date) =>
  parse(source, now).find((r) => r.section === 'hero')!

describe('parseResumeTex', () => {
  it('keeps one-argument \\resumeItem bullets, marking the bold lead-in', () => {
    const lines = experience()[0].description!.split('\n')
    expect(lines).toEqual([
      '**Production API:** 5 FastAPI endpoints deployed on AWS ECS Fargate',
      '**Enabled decisions involving $100,000,000+** by delivering governed datasets, validating ~97,800,000 matches',
      'Plain bullet with no bold lead-in'
    ])
  })

  it('still reads the older two-argument \\resumeItem{label}{text} form', () => {
    const legacy = tex.replace(
      String.raw`\resumeItem{Plain bullet with no bold lead-in}`,
      String.raw`\resumeItem{Onboarding}{cut new-feed time by 50\%}`
    )
    expect(experience(legacy)[0].description!.split('\n')[2]).toBe(
      '**Onboarding:** cut new-feed time by 50%'
    )
  })

  it('reads the role from a single-title header', () => {
    expect(hero().tags![0]).toBe('Data Platform Engineer')
  })

  it('splits a "$|$"-separated header into several roles', () => {
    const multi = header('Software Engineer $|$ Data Engineer') + body
    expect(hero(multi).tags!.slice(0, 2)).toEqual([
      'Software Engineer',
      'Data Engineer'
    ])
  })

  it('treats a degree with a future end date as in progress', () => {
    expect(hero().tags).toContain('MS Analytics (Data Science) @ Georgia Tech')
  })

  it('stops listing a degree as in progress once its end date has passed', () => {
    expect(hero(tex, new Date('2027-09-01')).tags).toEqual([
      'Data Platform Engineer'
    ])
  })
})

describe('assertSyncable', () => {
  it('accepts a normally parsed resume', () => {
    expect(() => assertSyncable(parse())).not.toThrow()
  })

  it('refuses to sync when an experience entry has no bullets', () => {
    const noBullets = tex.replace(/\\resumeItem\{.*\}\n/g, '')
    expect(() => assertSyncable(parse(noBullets))).toThrow(/no bullets/i)
  })

  it('refuses to sync when no role was found in the header', () => {
    const noRole = tex.replace(String.raw`\textbf{Data Platform Engineer}`, '')
    expect(() => assertSyncable(parse(noRole))).toThrow(/role/i)
  })
})
