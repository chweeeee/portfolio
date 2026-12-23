import { useEffect, useState } from "react";

function Brand({ footer = false }) {
  return (
    <div className={`brand${footer ? " footer-brand" : ""}`}>
      <a className="brand-photo-link" href="/menchie-egan.jpg" target="_blank" rel="noreferrer" aria-label="Open a larger photo of Menchie Egan">
        <img className="brand-mark" src="/menchie-egan.jpg" alt="" />
      </a>
      <a className="brand-name" href="#" aria-label="Back to top">
        MENCHIE EGAN <span className="brand-muted">/ IT STUDENT</span>
      </a>
    </div>
  );
}

function SectionLabel({ number, children }) {
  return (
    <p className="eyebrow">
      <span className="section-number">{number}</span> {children}
    </p>
  );
}

function App() {
  const [portfolio, setPortfolio] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;

    fetch("/api/portfolio")
      .then((response) => {
        if (!response.ok) {
          throw new Error(`The portfolio could not be loaded (${response.status}).`);
        }
        return response.json();
      })
      .then((data) => {
        if (active) setPortfolio(data);
      })
      .catch((cause) => {
        if (active) setError(cause.message || "The portfolio could not be loaded.");
      });

    return () => {
      active = false;
    };
  }, []);

  return (
    <>
      <header className="site-header">
        <Brand />
        <nav className="main-nav" aria-label="Main navigation">
          <a href="#about">About</a>
          <a href="#expertise">Expertise</a>
          <a href="#projects">Projects</a>
          <a href="#experience">Experience</a>
        </nav>
        <a className="header-link" href="#contact">Let’s connect <span aria-hidden="true">↗</span></a>
      </header>

      {error ? (
        <main className="load-state" role="alert">
          <h1>We couldn’t load the portfolio.</h1>
          <p>{error} Check that the Python server is running, then refresh.</p>
        </main>
      ) : portfolio ? (
        <main>
          <section className="hero" aria-labelledby="hero-title">
            <div className="hero-copy">
              <p className="eyebrow"><span className="eyebrow-dot" />{portfolio.hero.eyebrow}</p>
              <h1 id="hero-title">{portfolio.hero.titleLine}<br /><em>{portfolio.hero.titleAccent}</em></h1>
              <p className="hero-intro">{portfolio.hero.intro}</p>
              <div className="hero-actions">
                <a className="button button-dark" href="#projects">Explore my projects <span aria-hidden="true">↓</span></a>
                <a className="text-link" href={`mailto:${portfolio.contact.email}`}>Get in touch <span aria-hidden="true">↗</span></a>
              </div>
              <div className="hero-footnote"><span className="footnote-line" />{portfolio.hero.footnote}</div>
            </div>
            <div className="hero-art" aria-label="Menchie Egan's profile and portfolio">
              <div className="art-sticker sticker-top">CURIOUS<br />BY NATURE <span>↘</span></div>
              <div className="art-window">
                <div className="window-bar"><span /><span /><span /><small>menchie_egan</small></div>
                <div className="window-body">
                  <div className="code-line muted-code"><b>01</b> <span>const</span> interests = {"{"}</div>
                  <div className="code-line"><b>02</b> &nbsp; design: <i>"UI / UX"</i>,</div>
                  <div className="code-line"><b>03</b> &nbsp; build: <i>"Flutter + web"</i>,</div>
                  <div className="code-line"><b>04</b> &nbsp; goal: <i>"keep learning"</i></div>
                  <div className="code-line muted-code"><b>05</b> {"}"};</div>
                  <div className="terminal-cursor" aria-hidden="true" />
                </div>
              </div>
              <div className="profile-card">
                <img src="/menchie-egan.jpg" alt="Menchie Egan" />
                <div><strong>Menchie Egan</strong><small>BSIT STUDENT · LCCB</small></div>
              </div>
              <div className="art-sticker sticker-bottom"><span className="sticker-star">✳</span> DESIGN<br />WITH CARE</div>
              <div className="art-orbit orbit-one" />
              <div className="art-orbit orbit-two" />
              <span className="art-spark spark-one" aria-hidden="true">✳</span>
              <span className="art-spark spark-two" aria-hidden="true">✳</span>
            </div>
            <div className="hero-index"><span>01</span> / 05</div>
          </section>

          <section className="intro-strip" aria-label="Portfolio focus areas">
            <p>Thoughtful interfaces. Practical technology.</p>
            <div><span className="strip-number">01</span> Front-end & UI/UX <span className="strip-arrow">↗</span></div>
            <div><span className="strip-number">02</span> People-first solutions <span className="strip-arrow">↗</span></div>
          </section>

          <section className="personal-section section-pad" id="about" aria-labelledby="about-title">
            <div className="section-heading">
              <div>
                <SectionLabel number="01">A LITTLE ABOUT ME</SectionLabel>
                <h2 id="about-title">Ideas into<br /><em>intuitive interfaces.</em></h2>
              </div>
              <div className="personal-copy">
                <p>{portfolio.about.intro}</p>
                <p>{portfolio.about.focus}</p>
                <div className="school-note"><img className="school-mark" src="/lccb-seal.png" alt="La Consolacion College Bacolod seal" /><span><b>BS Information Technology</b><small>La Consolacion College Bacolod (LCCB)</small></span></div>
              </div>
            </div>
          </section>

          <section className="expertise-section section-pad" id="expertise" aria-labelledby="expertise-title">
            <div className="projects-top">
              <div>
                <SectionLabel number="02">WHAT I’M LEARNING & BUILDING</SectionLabel>
                <h2 id="expertise-title">Technical<br /><em>expertise.</em></h2>
              </div>
              <p className="projects-note">Foundational skills developed through coursework, collaborative projects, and hands-on practice.</p>
            </div>
            <div className="expertise-grid">
              {portfolio.expertise.map((area, index) => (
                <article className="expertise-card" key={area.title}>
                  <span className="expertise-index">0{index + 1}</span>
                  <h3>{area.title}</h3>
                  <p>{area.description}</p>
                  <div className="project-stack">{area.skills.map((skill) => <span key={skill}>{skill}</span>)}</div>
                </article>
              ))}
            </div>
          </section>

          <section className="personal-projects section-pad" id="projects" aria-labelledby="projects-title">
            <div className="section-heading">
              <div>
                <SectionLabel number="03">SELECTED COLLABORATIONS</SectionLabel>
                <h2 id="projects-title">Projects with<br /><em>purpose.</em></h2>
              </div>
              <p className="section-summary">I enjoy contributing to practical systems that support people and solve real-world challenges.</p>
            </div>
            <div className="featured-projects">
              {portfolio.projects.map((project, index) => (
                <article className="featured-project" key={project.name}>
                  <div className="featured-project-top">
                    <span>0{index + 1} / {project.category}</span>
                    <span className="card-icon" aria-hidden="true">{project.url ? "↗" : "✳"}</span>
                  </div>
                  <h3>{project.name}</h3>
                  <p className="project-tagline">{project.tagline}</p>
                  <p>{project.description}</p>
                  <div className="project-contribution"><b>{project.contributionLabel || "MY CONTRIBUTION"}</b><span>{project.contribution}</span></div>
                  {project.highlights?.length > 0 && (
                    <ul className="project-highlights">
                      {project.highlights.map((highlight) => <li key={highlight}><span>✓</span>{highlight}</li>)}
                    </ul>
                  )}
                  {project.skills?.length > 0 && (
                    <div className="project-stack">{project.skills.map((skill) => <span key={skill}>{skill}</span>)}</div>
                  )}
                  {project.url && (
                    <a className="project-repo-link" href={project.url} target="_blank" rel="noreferrer">
                      {project.linkLabel || "View project"} <span aria-hidden="true">↗</span>
                    </a>
                  )}
                </article>
              ))}
            </div>
            <p className="coursework-note"><span>ALSO IN COURSEWORK</span> Responsive mobile UI views and screen recreation using Flutter.</p>
          </section>

          <section className="experience-section section-pad" id="experience" aria-labelledby="experience-title">
            <div className="checklist-inner">
              <div className="checklist-copy">
                <SectionLabel number="04">CAMPUS & COLLABORATION</SectionLabel>
                <h2 id="experience-title">Learning by<br /><em>working together.</em></h2>
                <p>{portfolio.experience.summary}</p>
              </div>
              <div className="experience-list">
                {portfolio.experience.highlights.map((highlight, index) => (
                  <article className="experience-item" key={highlight.title}>
                    <span className="check-number">0{index + 1}</span>
                    <div><h3>{highlight.title}</h3><p>{highlight.description}</p></div>
                    <span className="check-mark" aria-hidden="true">↗</span>
                  </article>
                ))}
              </div>
            </div>
          </section>

          <section className="contact-section section-pad" id="contact" aria-labelledby="contact-title">
            <div className="contact-content">
              <div>
                <SectionLabel number="05">WHAT’S NEXT</SectionLabel>
                <h2 id="contact-title">Let’s build<br /><em>something useful.</em></h2>
              </div>
              <div className="contact-copy">
                <p>{portfolio.contact.goal}</p>
                <a className="contact-email" href={`mailto:${portfolio.contact.email}`}>{portfolio.contact.email}<span aria-hidden="true">↗</span></a>
                <p className="contact-caption">OPEN TO IT INTERNSHIP & OJT OPPORTUNITIES</p>
              </div>
            </div>
          </section>
        </main>
      ) : (
        <main className="load-state" aria-live="polite"><p>Loading Menchie’s portfolio…</p></main>
      )}

      <footer className="site-footer">
        <Brand footer />
        <p>Thank you for stopping by. Let’s keep learning.</p>
        <a className="back-top" href="#" aria-label="Back to top">BACK TO TOP ↑</a>
      </footer>
    </>
  );
}

export default App;
