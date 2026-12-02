import { contact, education, experienceMeta, modes, project } from "./data.js";

import { useState } from "react";

function ModeToggle({ mode, setMode }) {
  return (
    <div className="mode-toggle" role="tablist" aria-label="Resume mode">
      {Object.values(modes).map((m) => (
        <button
          key={m.key}
          role="tab"
          aria-selected={mode === m.key}
          className={`mode-toggle__btn ${mode === m.key ? "is-active" : ""}`}
          onClick={() => setMode(m.key)}
        >
          {m.label}
        </button>
      ))}
      <span
        className="mode-toggle__pill"
        style={{
          transform:
            mode === "frontend" ? "translateX(0%)" : "translateX(100%)",
        }}
      />
    </div>
  );
}

export default function App() {
  const [mode, setMode] = useState("frontend");
  const active = modes[mode];

  return (
    <div className="page">
      <header className="nav">
        <a href="#top" className="nav__brand">
          Andrew Park<span className="accent-dot">.</span>
        </a>
        <nav className="nav__links">
          <a href="#project">Projects</a>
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
              View Projects
            </a>
            <a href={active.resumeFile} download className="btn btn--ghost">
              Download {active.resumeLabel} ↓
            </a>
          </div>
          <p className="hero__meta">
            {contact.location} · {contact.email}
          </p>
        </section>

        <section id="project" className="project">
          <div className="section-label">Featured Project · Solo</div>
          <div className="project__grid">
            <img
              src="/images/congress-almanac-demo.gif"
              alt="congress alamanac demo gif"
              className="project__demo"
            />
            <div className="project__copy">
              <h2 className="project__title">{project.name}</h2>
              <p className="project__desc">{project.description}</p>
              <ul className="project__bullets">
                {project[0].bullets.map((b, i) => (
                  <li key={i}>{b}</li>
                ))}
              </ul>
              <div className="tag-row">
                {project[0].stack.map((s) => (
                  <span className="tag" key={s}>
                    {s}
                  </span>
                ))}
              </div>
              <div className="tag-row">
                <a
                  href={project.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn--primary btn--sm"
                >
                  Visit Live Site ↗
                </a>
                <a
                  href={project.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn--ghost btn--sm"
                >
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 16 16"
                    fill="currentColor"
                    aria-hidden="true"
                  >
                    <path
                      fillRule="evenodd"
                      d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.01 8.01 0 0 0 16 8c0-4.42-3.58-8-8-8Z"
                    />
                  </svg>
                  GitHub ↗
                </a>
              </div>
            </div>
          </div>
        </section>
        <section id="project" className="project">
          <div className="section-label">Featured Project · Solo</div>
          <div className="project__grid">
            <img
              src="/images/162-0-demo.gif"
              alt="162-0 demo — drafting an all-time MLB roster"
              className="project__demo"
            />
            <div className="project__copy">
              <h2 className="project__title">{project.name}</h2>
              <p className="project__desc">{project.description}</p>
              <ul className="project__bullets">
                {project[1].bullets.map((b, i) => (
                  <li key={i}>{b}</li>
                ))}
              </ul>
              <div className="tag-row">
                {project[1].stack.map((s) => (
                  <span className="tag" key={s}>
                    {s}
                  </span>
                ))}
              </div>
              <div className="tag-row">
                <a
                  href={project.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn--primary btn--sm"
                >
                  Visit Live Site ↗
                </a>
                <a
                  href={project.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn--ghost btn--sm"
                >
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 16 16"
                    fill="currentColor"
                    aria-hidden="true"
                  >
                    <path
                      fillRule="evenodd"
                      d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.01 8.01 0 0 0 16 8c0-4.42-3.58-8-8-8Z"
                    />
                  </svg>
                  GitHub ↗
                </a>
              </div>
            </div>
          </div>
        </section>

        <section id="experience" className="experience">
          <div className="section-label">Experience</div>
          <div className="experience__card">
            <div className="experience__head">
              <div>
                <h3 className="experience__role">{experienceMeta.role}</h3>
                <a
                  href={experienceMeta.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="experience__company"
                >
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
            Open to {active.title.toLowerCase()} roles. Reach out directly or
            grab the {active.resumeLabel.toLowerCase()}.
          </p>
          <div className="hero__actions">
            <a href={`mailto:${contact.email}`} className="btn btn--primary">
              {contact.email}
            </a>
            <a href={active.resumeFile} download className="btn btn--ghost">
              Download {active.resumeLabel} ↓
            </a>
            <a
              href={contact.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn--ghost"
            >
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="currentColor"
                aria-hidden="true"
              >
                <path d="M20.45 20.45h-3.55v-5.57c0-1.33-.02-3.03-1.85-3.03-1.86 0-2.14 1.45-2.14 2.94v5.66H9.36V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.38-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12ZM7.12 20.45H3.56V9h3.56v11.45Z" />
              </svg>
              LinkedIn
            </a>
          </div>
        </section>
      </main>

      <footer className="footer">
        <span>© {new Date().getFullYear()} Andrew Park</span>
        <span>{contact.location}</span>
      </footer>
    </div>
  );
}
