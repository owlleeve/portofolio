import { useState, type ReactNode } from 'react'
import {
  internship,
  competitions,
  organizations,
  skillGroups,
  languages,
  certifications,
  projects,
} from '../data'

function Tabs({
  labels,
  selected,
  choose,
}: {
  labels: string[]
  selected: number
  choose: (i: number) => void
}) {
  return (
    <div className="tabs">
      {labels.map((label, i) => (
        <button key={label} aria-pressed={i === selected} onClick={() => choose(i)}>
          {label}
        </button>
      ))}
    </div>
  )
}

type Inspect = (title: string, text: ReactNode) => void
export function Experience({ inspect }: { inspect: Inspect }) {
  const [tab, setTab] = useState(0)
  return (
    <article className="paper">
      <h2>Experience</h2>
      <Tabs labels={['Internship', 'Competitions', 'Campus']} selected={tab} choose={setTab} />
      <div id="work">
        {tab === 0 && (
          <>
            <h3>{internship.role}</h3>
            <small>DPUPK · UNDIP · {internship.period}</small>
            <p>
              I built and tested features for four library apps, from staff reporting to a bilingual
              board game catalog.
            </p>
            <button
              onClick={() =>
                inspect(
                  'Library projects',
                  <>
                    <p>{internship.organization}</p>
                    <ul>
                      {internship.highlights.map((t) => (
                        <li key={t}>{t}</li>
                      ))}
                    </ul>
                    {internship.selectedProjects.map((item) => (
                      <div className="row" key={item.id}>
                        <b>{item.name}</b>
                        {item.summary}
                        {item.href && (
                          <p>
                            <a href={item.href} target="_blank" rel="noreferrer">
                              Live website
                            </a>
                          </p>
                        )}
                      </div>
                    ))}
                  </>,
                )
              }
            >
              See all four projects
            </button>
          </>
        )}
        {tab === 1 &&
          competitions.map((c) => (
            <div className="row" key={c.id}>
              <button
                onClick={() =>
                  inspect(
                    c.project,
                    <>
                      <p>
                        {c.event} · {c.year}
                      </p>
                      {c.roleBadge && <b>{c.roleBadge}</b>}
                      {c.contributions.map((t) => (
                        <p key={t}>{t}</p>
                      ))}
                      <div className="actions">
                        {c.links?.map((link) => (
                          <a key={link.href} href={link.href} target="_blank" rel="noreferrer">
                            {link.label}
                          </a>
                        ))}
                      </div>
                    </>,
                  )
                }
              >
                {c.project.split(' (')[0]}
              </button>
              <small>
                {c.event.split(' – ')[0]} · {c.year}
              </small>
            </div>
          ))}
        {tab === 2 &&
          organizations.map((o) => (
            <div className="row" key={o.id}>
              <button
                onClick={() =>
                  inspect(
                    o.role,
                    <>
                      <p>
                        {o.organization} · {o.period}
                      </p>
                      <p>{o.summary}</p>
                    </>,
                  )
                }
              >
                {o.organization.split(/ · | Fakultas/)[0]}
              </button>
              <small>{o.period}</small>
            </div>
          ))}
      </div>
    </article>
  )
}

const tools = [
  'React',
  'Next.js',
  'TypeScript',
  'Laravel',
  'Firebase',
  'PostgreSQL',
  'Python',
  'Git',
]
const icons = ['R', 'N', 'TS', 'L', 'F', 'P', 'Py', 'G']
const colors = [
  '#017a98',
  '#222032',
  '#285ca0',
  '#c43f32',
  '#b45109',
  '#305981',
  '#356c49',
  '#8f3961',
]
export function Skills({ inspect }: { inspect: Inspect }) {
  const [tab, setTab] = useState(0)
  const [skill, selectSkill] = useState(0)
  const matches = projects.filter((p) => p.tags.includes(tools[skill]))
  const group = skillGroups.find((g) => g.skills.includes(tools[skill]))
  return (
    <article className="paper">
      <h2>Skills &amp; tools</h2>
      <Tabs labels={['Toolbox', 'Certificates', 'Languages']} selected={tab} choose={setTab} />
      <div id="kit">
        {tab === 0 && (
          <>
            <div id="inventory">
              {tools.map((tool, i) => (
                <button key={tool} aria-pressed={skill === i} onClick={() => selectSkill(i)}>
                  <i aria-hidden="true" style={{ background: colors[i] }}>
                    {icons[i]}
                  </i>
                  {tool}
                </button>
              ))}
            </div>
            <p id="use" aria-live="polite">
              {matches.length ? matches.map((p) => p.name).join(' · ') : group?.note}
            </p>
            <button
              className="under"
              onClick={() =>
                inspect(
                  'All skills',
                  <>
                    {skillGroups.map((g) => (
                      <div className="row" key={g.id}>
                        <b>{g.title}</b>
                        <p>{g.note}</p>
                        {g.skills.join(' · ')}
                      </div>
                    ))}
                  </>,
                )
              }
            >
              All skills
            </button>
          </>
        )}
        {tab === 1 &&
          certifications.map((c) => (
            <div key={c.id} className="row">
              <b>{c.issuer}</b>
              {c.title}
            </div>
          ))}
        {tab === 2 &&
          languages.map((l) => (
            <div key={l.name} className="row">
              <b>{l.name}</b>
              {l.level}
            </div>
          ))}
      </div>
    </article>
  )
}
