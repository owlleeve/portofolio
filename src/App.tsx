import { useEffect, useRef, useState, type ReactNode } from 'react'
import { Menu, Volume2, VolumeX, X } from 'lucide-react'
import { site, projects } from './data'
import type { Project } from './types'
import { useAmbientSound } from './hooks/useAmbientSound'
import { useLocalTime } from './hooks/useLocalTime'
import { Projects, ProjectPage } from './garden/Projects'
import { Experience, Skills } from './garden/Journal'

const mori = '/garden/mori.svg'
const clues = { about: 'By the desk', works: 'Near the crystals', skills: 'By the lanterns' }
const email = site.links.email!
type Panel = { title: string; body: ReactNode }
function fromHash() {
  return projects.find((p) => '#work/' + p.id === window.location.hash)
}
function loadBag(): string[] {
  try {
    const stored = JSON.parse(localStorage.getItem('owlleeve-stars') || '[]')
    if (Array.isArray(stored)) return Object.keys(clues).filter((id) => stored.includes(id))
  } catch {
    /* Private browsing can disable storage. */
  }
  return []
}

function Letter() {
  const [text, setText] = useState('')
  const [label, setLabel] = useState('Copy email')
  return (
    <>
      <p>To Olivia in Semarang</p>
      <label>
        Your message
        <textarea
          rows={4}
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Hi Olivia,"
        />
      </label>
      <div className="actions">
        <a
          className="btn"
          href={`mailto:${email}?subject=Hello%20from%20Pocket%20Garden&body=${encodeURIComponent(text)}`}
        >
          Open email app
        </a>
        <button
          className="under"
          onClick={async () => {
            try {
              await navigator.clipboard.writeText(email)
              setLabel('Copied!')
            } catch {
              setLabel(email)
            }
          }}
        >
          {label}
        </button>
      </div>
    </>
  )
}

function Header({ onBag, count }: { onBag: () => void; count: number }) {
  const sound = useAmbientSound()
  const [menu, setMenu] = useState(false)
  const [current, setCurrent] = useState('top')
  const control = useRef<HTMLButtonElement>(null)
  const header = useRef<HTMLElement>(null)
  useEffect(() => {
    function scroll() {
      setCurrent(
        Array.from(document.querySelectorAll('main section')).find(
          (el) => el.getBoundingClientRect().bottom > innerHeight * 0.45,
        )?.id || 'contact',
      )
    }
    function key(e: KeyboardEvent) {
      if (menu && e.key === 'Escape') {
        setMenu(false)
        control.current?.focus()
      }
    }
    function outside(e: Event) {
      if (!header.current?.contains(e.target as Node)) setMenu(false)
    }
    scroll()
    window.addEventListener('scroll', scroll, { passive: true })
    document.addEventListener('keydown', key)
    document.addEventListener('pointerdown', outside)
    document.addEventListener('focusin', outside)
    return () => {
      window.removeEventListener('scroll', scroll)
      document.removeEventListener('keydown', key)
      document.removeEventListener('pointerdown', outside)
      document.removeEventListener('focusin', outside)
    }
  }, [menu])
  return (
    <header ref={header} className="paper">
      <a href="#top" className="brand" onClick={() => setMenu(false)}>
        <img src={mori} alt="" />
        owlleeve
      </a>
      <nav id="links" aria-label="Primary navigation" className={menu ? 'open' : ''}>
        {site.nav.map((n) => (
          <a
            key={n.id}
            href={n.href}
            onClick={() => setMenu(false)}
            aria-current={current === n.id ? 'location' : undefined}
            className={current === n.id ? 'active' : ''}
          >
            {n.label}
          </a>
        ))}
      </nav>
      <div className="tools">
        <button
          id="sound"
          aria-pressed={sound.enabled}
          aria-label={
            sound.failed ? 'Retry background music' : 'Background music, Mori’s Afternoon'
          }
          title={
            sound.failed
              ? 'Music unavailable. Tap to retry.'
              : sound.enabled
                ? 'Pause Mori’s Afternoon'
                : 'Play Mori’s Afternoon'
          }
          onClick={sound.toggle}
        >
          {sound.enabled ? <Volume2 /> : <VolumeX />}
        </button>
        <button
          id="bag"
          onClick={() => {
            setMenu(false)
            onBag()
          }}
          aria-label={`Star bag, ${count} of 3`}
        >
          <img src="/garden/bag.png" alt="" />
          <span id="count">{count}</span>
        </button>
        <button
          id="menu"
          ref={control}
          aria-label="Menu"
          aria-expanded={menu}
          aria-controls="links"
          onClick={() => setMenu(!menu)}
        >
          {menu ? <X /> : <Menu />}
        </button>
      </div>
    </header>
  )
}

export default function App() {
  const [found, setFound] = useState(loadBag)
  const [notice, setNotice] = useState('')
  const [stars, setStars] = useState(0)
  const [project, setProject] = useState(fromHash)
  const [panel, setPanel] = useState<Panel | null>(null)
  const dialog = useRef<HTMLDialogElement>(null)
  const pushed = useRef(false)
  const time = useLocalTime()
  const complete = found.length === 3
  const active = !!(panel || project)
  const next = Object.entries(clues).find(([id]) => !found.includes(id))
  function inspect(title: string, body: ReactNode) {
    setPanel({ title, body })
  }
  function open(p: Project) {
    if (project) history.replaceState(null, '', '#work/' + p.id)
    else {
      history.pushState(null, '', '#work/' + p.id)
      pushed.current = true
    }
    setPanel(null)
    setProject(p)
  }
  function close() {
    if (project) {
      if (pushed.current) history.back()
      else history.replaceState(null, '', '#works')
    }
    pushed.current = false
    setProject(undefined)
    setPanel(null)
  }
  useEffect(() => {
    function sync() {
      const p = fromHash()
      if (!p) pushed.current = false
      setProject(p)
      setPanel(null)
    }
    if (fromHash())
      document.getElementById('works')?.scrollIntoView({ behavior: 'instant', block: 'center' })
    window.addEventListener('hashchange', sync)
    window.addEventListener('popstate', sync)
    return () => {
      window.removeEventListener('hashchange', sync)
      window.removeEventListener('popstate', sync)
    }
  }, [])
  useEffect(() => {
    const el = dialog.current!
    if (active) {
      if (!el.open) el.showModal()
      el.scrollTop = 0
      el.querySelector('button')?.focus({ preventScroll: true })
    } else el.close()
  }, [active, project, panel])
  useEffect(() => {
    if (!notice) return
    const timer = window.setTimeout(() => setNotice(''), 2800)
    return () => clearTimeout(timer)
  }, [notice])

  function bag() {
    inspect(
      complete ? 'Night owl!' : 'Star bag',
      <>
        <p>
          {complete
            ? 'All three stars! Mori earned a little crown.'
            : 'Select a clue to visit that part of the garden.'}
        </p>
        {Object.entries(clues).map(([id, label]) => (
          <div key={id} className="row">
            {found.includes(id) ? (
              '★ ' + label
            ) : (
              <button
                className="under"
                onClick={() => {
                  close()
                  requestAnimationFrame(() =>
                    document.getElementById(id)?.scrollIntoView({ block: 'center' }),
                  )
                }}
              >
                ☆ {label}
              </button>
            )}
          </div>
        ))}
      </>,
    )
  }
  function gem(id: string) {
    if (found.includes(id)) return null
    return (
      <button
        className="gem"
        aria-label="Collect a star"
        onClick={() => {
          const items = [...found, id]
          setFound(items)
          try {
            localStorage.setItem('owlleeve-stars', JSON.stringify(items))
          } catch {
            /* Keep the current session. */
          }
          setNotice(
            items.length === 3
              ? 'All three stars! Check Mori’s crown.'
              : `Star collected! ${items.length} / 3`,
          )
        }}
      >
        <img src="/garden/gem.png" alt="" />
      </button>
    )
  }
  function visit() {
    inspect(
      'Meet Mori',
      <>
        <p>Hi, I’m Mori. I carry Olivia’s letters across Semarang.</p>
        <p>
          {next
            ? 'I hid three stars on the way. Try looking ' + next[1].toLowerCase() + '.'
            : 'You found all three stars. Thanks for the crown!'}
        </p>
        <div className="actions">
          <a href="#about" className="btn" onClick={close}>
            Visit the study
          </a>
          <button className="under" onClick={bag}>
            Star bag
          </button>
        </div>
      </>,
    )
  }
  function desk() {
    inspect(
      'On my desk',
      <>
        <p>{site.about}</p>
        {site.focus.map((f) => (
          <div className="row" key={f.title}>
            <b>{f.title}</b>
            {f.description}
          </div>
        ))}
        <p>
          I worked on catching duplicate check-ins in TandaIU. Once a student is checked in, another
          tap shouldn’t create a second attendance record.
        </p>
        <button className="btn" onClick={() => open(projects[0])}>
          See TandaIU
        </button>
      </>,
    )
  }
  const letter = () => inspect('Write a letter', <Letter />)

  return (
    <>
      <Header count={found.length} onBag={bag} />
      <main className={complete ? 'won' : ''}>
        <section id="top">
          <div id="birds" aria-hidden="true">
            <i />
            <i />
            <i />
          </div>
          <div className="intro">
            <h1>
              Olivia
              <br />
              Oktaviani
            </h1>
            <p>
              <b aria-hidden="true">&gt;_</b> Software development &amp; QA
            </p>
            <p>
              <img src="/garden/pin.png" alt="" />
              {site.location}
            </p>
            <a href="#works" className="btn">
              <span className="play" />
              View projects
            </a>
          </div>
          <button id="guide" className="owl" onClick={visit} aria-label="Meet Mori and get a clue">
            <img src={mori} alt="" />
          </button>
          <a id="down" href="#about" aria-label="Scroll to About">
            <span />
            <span />
          </a>
        </section>
        <section id="about">
          <article className="paper">
            <h2>About me</h2>
            <p>I study Informatics at Universitas Diponegoro.</p>
            <p>I build and test apps. What happens if you tap “Check in” twice? Try my laptop.</p>
            <hr />
            <div className="line">
              <span>{site.educationPeriod}</span>
              <button onClick={desk}>My desk</button>
            </div>
          </article>
          <button className="spot desk" onClick={desk} aria-label="Explore the laptop">
            <span>Open laptop</span>
          </button>
          {gem('about')}
        </section>
        <section id="works">
          {Array.from({ length: 28 }, (_, i) => (
            <i
              key={i}
              aria-hidden="true"
              className="spark"
              style={{
                left: ((i * 37) % 97) + '%',
                top: ((i * i * 17) % 93) + '%',
                animationDelay: -i * 0.41 + 's',
              }}
            />
          ))}
          <Projects open={open} modalOpen={active} />
          {gem('works')}
        </section>
        <section id="experience">
          <Experience inspect={inspect} />
        </section>
        <section id="skills">
          <Skills inspect={inspect} />
          {gem('skills')}
        </section>
        <section id="contact">
          <article className="paper">
            <h2>Say hello!</h2>
            <p>{site.availability}</p>
            <a href={'mailto:' + email}>{email}</a>
            <div className="actions">
              <button className="btn" onClick={letter}>
                <img src="/garden/mail.png" alt="" />
                Write a letter
              </button>
              <a href={site.links.github} target="_blank" rel="noreferrer">
                GitHub
              </a>
            </div>
          </article>
          <button id="post" className="spot" aria-label="Open the mailbox" onClick={letter}>
            <img src="/garden/mail.png" alt="" />
          </button>
          <a href="#top" className="btn" id="back">
            Back to top
          </a>
        </section>
      </main>
      <footer>
        <span>owlleeve · {site.name}</span>
        <span>Semarang · {time} WIB</span>
        <button onClick={() => setStars((n) => n + 1)}>
          ★ {stars ? `Stars left: ${stars}` : 'Leave a star'}
        </button>
      </footer>
      <dialog
        ref={dialog}
        className="paper"
        aria-labelledby="title"
        onCancel={(e) => {
          e.preventDefault()
          close()
        }}
        onClick={(e) => {
          if (e.target === e.currentTarget) {
            const r = e.currentTarget.getBoundingClientRect()
            if (
              e.clientX < r.left ||
              e.clientX > r.right ||
              e.clientY < r.top ||
              e.clientY > r.bottom
            )
              close()
          }
        }}
      >
        <button id="close" onClick={close} aria-label="Close">
          ×
        </button>
        {project ? (
          <ProjectPage project={project} open={open} />
        ) : (
          panel && (
            <>
              <img src={mori} alt="" />
              <h2 id="title">{panel.title}</h2>
              {panel.body}
            </>
          )
        )}
      </dialog>
      {notice && (
        <div id="notice" role="status">
          {notice}
        </div>
      )}
    </>
  )
}
