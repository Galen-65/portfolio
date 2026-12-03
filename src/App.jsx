import { portfolioData } from './data/portfolioData.js';

function App() {
  const {
    name,
    role,
    tagline,
    about,
    email,
    githubUrl,
    availability,
    skills,
    projects,
  } = portfolioData;

  const year = new Date().getFullYear();

  return (
    <div className="page">
      <header className="site-header">
        <div className="container header-inner">
          <a className="brand" href="#top">
            <span className="brand-dot" aria-hidden="true" />
            <span>{name}</span>
          </a>
          <nav className="nav" aria-label="Primary navigation">
            <a href="#about">About</a>
            <a href="#projects">Projects</a>
            <a href="#skills">Skills</a>
            <a href="#contact">Contact</a>
          </nav>
        </div>
      </header>

      <main id="top">
        <section className="hero container">
          <div className="badge">{availability}</div>
          <h1>
            Hi, I&apos;m <span className="accent">{name}</span>.<br />
            {role}.
          </h1>
          <p className="hero-tagline">{tagline}</p>
          <div className="hero-actions">
            <a className="btn btn-primary" href="#projects">
              View Projects
            </a>
            <a
              className="btn btn-secondary"
              href={githubUrl}
              target="_blank"
              rel="noreferrer"
            >
              GitHub Profile
            </a>
          </div>
        </section>

        <section id="about" className="section container">
          <div className="section-head">
            <span className="section-label">About</span>
            <h2>A quick introduction</h2>
          </div>
          <div className="card about-card">
            <p>{about}</p>
          </div>
        </section>

        <section id="projects" className="section container">
          <div className="section-head">
            <span className="section-label">Projects</span>
            <h2>Selected work</h2>
          </div>
          <div className="grid projects-grid">
            {projects.map((project) => (
              <article key={project.title} className="card project-card">
                <div className="project-top">
                  <span className="pill">{project.status}</span>
                </div>
                <h3>{project.title}</h3>
                <p>{project.description}</p>
                <ul className="tag-list">
                  {project.tags.map((tag) => (
                    <li key={tag} className="tag">
                      {tag}
                    </li>
                  ))}
                </ul>
                <a
                  className="project-link"
                  href={project.link}
                  target="_blank"
                  rel="noreferrer"
                >
                  {project.linkLabel} &rarr;
                </a>
              </article>
            ))}
          </div>
        </section>

        <section id="skills" className="section container">
          <div className="section-head">
            <span className="section-label">Skills</span>
            <h2>Tools &amp; technologies</h2>
          </div>
          <div className="grid skills-grid">
            {skills.map((category) => (
              <div key={category.group} className="card skill-card">
                <h3>{category.group}</h3>
                <ul className="skill-list">
                  {category.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        <section id="contact" className="section container">
          <div className="card contact-card">
            <span className="section-label">Contact</span>
            <h2>Let&apos;s connect</h2>
            <p>
              Have a project idea, question, or opportunity? Reach out anytime.
            </p>
            <div className="hero-actions">
              <a className="btn btn-primary" href={`mailto:${email}`}>
                Email Me ({email})
              </a>
              <a
                className="btn btn-secondary"
                href={githubUrl}
                target="_blank"
                rel="noreferrer"
              >
                GitHub
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="container footer-inner">
          <span>
            &copy; {year} {name}
          </span>
          <span>Built with React &amp; Vite</span>
        </div>
      </footer>
    </div>
  );
}

export default App;
