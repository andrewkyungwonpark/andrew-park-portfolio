import { useState } from 'react'
import { modes, project, experienceMeta, education, contact } from './data.js'

function ModeToggle({ mode, setMode }) {
  return (
    <div className="mode-toggle" role="tablist" aria-label="Resume mode">
      {Object.values(modes).map((m) => (
        <button
          key={m.key}
          role="tab"
          aria-selected={mode === m.key}
          className={`mode-toggle__btn ${mode === m.key ? 'is-active' : ''}`}
          onClick={() => setMode(m.key)}
        >
          {m.label}
        </button>
      ))}
      <span
        className="mode-toggle__pill"
        style={{ transform: mode === 'frontend' ? 'translateX(0%)' : 'translateX(100%)' }}
      />
    </div>
  )
}

function ProjectMockup() {
  return (
    <div className="mockup" aria-hidden="true">
      <div className="mockup__chrome">
        <span className="mockup__dot" />
        <span className="mockup__dot" />
        <span className="mockup__dot" />
        <span className="mockup__url">mlb-162.vercel.app</span>
      </div>
      <div className="mockup__body">
        <div className="mockup__field">
          <svg viewBox="0 0 200 140" className="mockup__diamond">
            <polygon points="100,20 170,80 100,130 30,80" fill="none" stroke="var(--accent)" strokeWidth="2" opacity="0.6" />
            <circle cx="100" cy="20" r="5" fill="var(--accent)" />
            <circle cx="170" cy="80" r="5" fill="var(--accent)" />
            <circle cx="100" cy="130" r="5" fill="var(--accent)" />
            <circle cx="30" cy="80" r="5" fill="var(--accent)" />
          </svg>
        </div>
        <div className="mockup__roster">
          {Array.from({ length: 9 }).map((_, i) => (
            <div className="mockup__slot" key={i}>
              <span className="mockup__slot-num">{i + 1}</span>
              <span className="mockup__slot-bar" />
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default function App() {
  const [mode, setMode] = useState('frontend')
  const active = modes[mode]

  return (
    <div className="page">
      <header className="nav">
        <a href="#top" className="nav__brand">
          Andrew Park<span className="accent-dot">.</span>
        </a>
        <nav className="nav__links">
          <a href="#project">Project</a>
          <a href="#experience">Experience</a>
          <a href="#skills">Skills</a>
          <a href="#contact">Contact</a>
        </nav>
        <div className="nav__actions">
          <ModeToggle mode={mode} setMode={setMode} />
        </div>
      </header>

      <main id="top">
        <section className="hero">
          <p className="hero__eyebrow">{active.title}</p>
          <h1 className="hero__title">
            Building fast, thoughtful
            <br />
            web products.
          </h1>
          <p className="hero__tagline">{active.tagline}</p>
          <div className="hero__actions">
            <a href="#project" className="btn btn--primary">
              View Project
            </a>
            <a href={active.resumeFile} download className="btn btn--ghost">
              Download {active.resumeLabel} ↓
            </a>
          </div>
          <p className="hero__meta">{contact.location} · {contact.email}</p>
        </section>

        <section id="project" className="project">
          <div className="section-label">Featured Project · Solo</div>
          <div className="project__grid">
            <ProjectMockup />
            <div className="project__copy">
              <h2 className="project__title">{project.name}</h2>
              <p className="project__desc">{project.description}</p>
              <ul className="project__bullets">
                {project.bullets.map((b, i) => (
                  <li key={i}>{b}</li>
                ))}
              </ul>
              <div className="tag-row">
                {project.stack.map((s) => (
                  <span className="tag" key={s}>
                    {s}
                  </span>
                ))}
              </div>
              <a href={project.url} target="_blank" rel="noopener noreferrer" className="btn btn--primary btn--sm">
                Visit Live Site ↗
              </a>
            </div>
          </div>
        </section>

        <section id="experience" className="experience">
          <div className="section-label">Experience</div>
          <div className="experience__card">
            <div className="experience__head">
              <div>
                <h3 className="experience__role">{experienceMeta.role}</h3>
                <a href={experienceMeta.url} target="_blank" rel="noopener noreferrer" className="experience__company">
                  {experienceMeta.company} ↗
                </a>
              </div>
              <div className="experience__meta">
                <span>{experienceMeta.dates}</span>
                <span>{experienceMeta.location}</span>
              </div>
            </div>
            <ul className="experience__bullets">
              {active.experienceBullets.map((b, i) => (
                <li key={i}>{b}</li>
              ))}
            </ul>
          </div>
        </section>

        <section id="skills" className="skills">
          <div className="section-label">Skills</div>
          <div className="skills__grid">
            {active.skills.map((group) => (
              <div className="skills__group" key={group.category}>
                <h4>{group.category}</h4>
                <div className="tag-row">
                  {group.items.map((item) => (
                    <span className="tag tag--sm" key={item}>
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="education">
          <div className="section-label">Education</div>
          <div className="education__grid">
            {education.map((e) => (
              <div className="education__item" key={e.school}>
                <h4>{e.school}</h4>
                <p>{e.detail}</p>
              </div>
            ))}
          </div>
        </section>

        <section id="contact" className="contact">
          <div className="section-label">Contact</div>
          <h2 className="contact__title">Let's build something.</h2>
          <p className="contact__desc">
            Open to {active.title.toLowerCase()} roles. Reach out directly or grab the {active.resumeLabel.toLowerCase()}.
          </p>
          <div className="hero__actions">
            <a href={`mailto:${contact.email}`} className="btn btn--primary">
              {contact.email}
            </a>
            <a href={active.resumeFile} download className="btn btn--ghost">
              Download {active.resumeLabel} ↓
            </a>
          </div>
        </section>
      </main>

      <footer className="footer">
        <span>© {new Date().getFullYear()} Andrew Park</span>
        <span>{contact.location}</span>
      </footer>
    </div>
  )
}
