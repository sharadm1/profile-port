import { useState } from 'react'
import portrait from './assets/pp-cutout.png'
import './App.css'
import AssistantChat from './AssistantChat'

const skills = [
  'React.js',
  'JavaScript (ES6+)',
  'Tailwind CSS',
  'REST APIs',
  'Node.js',
  'Express.js',
  'MongoDB',
  'Git & GitHub',
  'Test Automation',
]


const services = [
  {
    number: '01',
    title: 'FRONTEND DEVELOPMENT',
    description:
      'Responsive, fast interfaces built with React.js, JavaScript (ES6+) and Tailwind CSS, with attention to usability and consistent behavior across devices.',
  },
  {
    number: '02',
    title: 'REUSABLE UI COMPONENTS',
    description:
      'Clean, reusable React components that keep codebases maintainable and make new features quicker to ship.',
  },
  {
    number: '03',
    title: 'REST API INTEGRATION',
    description:
      'Connecting frontends to REST APIs, handling loading, error and edge-case states so the UI stays stable.',
  },
  {
    number: '04',
    title: 'MERN STACK PROJECTS',
    description:
      'Full-stack apps with MongoDB, Express.js, React and Node.js, from database and API to a polished interface.',
  },
  {
    number: '05',
    title: 'QA & TEST AUTOMATION',
    description:
      'Manual, automation and regression testing background: I catch bugs, verify fixes and care about release quality.',
  },
  {
    number: '06',
    title: 'GIT & TEAM COLLABORATION',
    description:
      'Daily work with Git and GitHub: branches, pull requests and code reviews alongside senior developers.',
  },
]

const projects = [
  {
    number: '01',
    type: 'WEB APP',
    title: 'Shotify',
    description:
      'Photographer discovery platform with location-based search, profile galleries and a responsive, polished interface.',
    tags: ['React', 'Tailwind CSS', 'JavaScript'],
    live: 'https://shotifyoriginal.vercel.app',
    code: 'https://github.com/sharadm1',
  },
  {
    number: '02',
    type: 'PORTFOLIO',
    title: 'Personal Portfolio',
    description:
      'Dark, animation-driven portfolio with a rising portrait hero, scrolling skills band and a fully responsive layout.',
    tags: ['React', 'CSS', 'Vite'],
    live: '',
    code: 'https://github.com/sharadm1',
  },
  {
    number: '03',
    type: 'UI / LOGIC',
    title: 'Calculator App',
    description:
      'Clean calculator with keyboard support, operator highlighting and a live expression preview.',
    tags: ['JavaScript', 'HTML', 'CSS'],
    live: '',
    code: 'https://github.com/sharadm1',
  },
]

const navLinks = [
  ['HOME', '#home'],
  ['ABOUT', '#about'],
  ['SERVICE', '#services'],
  ['PROJECT', '#projects'],
  ['CONTACT', '#contact'],
]
const profileLines = [
  ['name', "'Sharad Mane'"],
  ['role', "'Software Developer'"],
  ['stack', "['React', 'TypeScript', 'Node.js']"],
  ['focus', "'Clean, scalable UI'"],
  ['status', "'Open to work'"],
]

const stats = [
  [projects.length, 'PROJECTS'],
  [services.length, 'SERVICES'],
  [skills.length, 'TECHNOLOGIES'],
]

// country code + number, digits only (e.g. 919876543210)
const WHATSAPP_NUMBER = '8975978809'
const whatsappLink = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
  "Hi Sharad, I saw your portfolio and I'd like to connect.",
)}`
function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const closeMenu = () => setMenuOpen(false)

  return (
    <div className="site-shell">
      <header className="site-header">
        <a className="wordmark" href="#home" onClick={closeMenu}>
          SHARAD MANE<span>.</span>
        </a>

        <button
          className="menu-toggle"
          type="button"
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={menuOpen}
          aria-controls="primary-navigation"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <span />
          <span />
        </button>

        <nav
          className={`primary-navigation${menuOpen ? ' is-open' : ''}`}
          id="primary-navigation"
          aria-label="Primary navigation"
        >
          {navLinks.map(([label, href]) => (
            <a href={href} key={label} onClick={closeMenu}>
              {label}
            </a>
          ))}
        </nav>
      </header>

      <main>
        {/* ================= HERO ================= */}
        <section className="hero-section" id="home" aria-labelledby="hero-title">
          <p className="hero-kicker">SOFTWARE DEVELOPER · AVAILABLE FOR WORK</p>

          {/* Layer 1 (back): giant text */}
          <h1 className="hero-title" id="hero-title">
            PORTFOLIO
          </h1>

          {/* Layer 2: glow */}
          <span className="hero-photo-glow" aria-hidden="true" />

          {/* Layer 3 (front): transparent PNG rising from bottom */}
          <div className="hero-photo" aria-hidden="true">
            <img
              src={portrait}
              alt=""
              className="hero-profile-picture"
              fetchPriority="high"
            />
          </div>

          {/* Layer 4: UI */}
          <div className="hero-bottom">
            <p className="hero-role">
              <strong>Software</strong> <em>Developer</em>
            </p>

            <a className="round-link" href="#about" aria-label="Explore the portfolio">
              <span aria-hidden="true">↘</span>
            </a>

            <a className="pill-link" href="#contact">
              Contact <span aria-hidden="true">↗</span>
            </a>
          </div>

          <div className="hero-signature" aria-hidden="true">
            <span>SM</span>
            <span className="signature-line" />
            <span>DESIGN · CODE · BUILD</span>
          </div>

          <span className="hero-index" aria-hidden="true">
            01 / 04
          </span>
        </section>

        {/* ================= INTRO ================= */}
        <section
          className="intro-section section-wrap"
          id="about"
          aria-labelledby="intro-title"
        >
         <div className="intro-art">
  <div className="intro-code" role="img" aria-label="Developer profile summary">
    <div className="intro-code-bar" aria-hidden="true">
      <i /><i /><i />
      <span>profile.js</span>
    </div>

    <pre className="intro-code-body" aria-hidden="true">
      <code>
        <span className="ln">1</span>
        <span className="kw">const</span> <span className="fn">developer</span> = {'{'}
        {'\n'}
        {profileLines.map(([key, value], i) => (
          <span key={key}>
            <span className="ln">{i + 2}</span>
            {'  '}{key}: <span className="str">{value}</span>,{'\n'}
          </span>
        ))}
        <span className="ln">{profileLines.length + 2}</span>
        {'}'}
      </code>
    </pre>

    <ul className="intro-stats">
      {stats.map(([value, label]) => (
        <li key={label}>
          <strong>{String(value).padStart(2, '0')}</strong>
          <span>{label}</span>
        </li>
      ))}
    </ul>
  </div>

  <span className="intro-monogram"></span>
  <span className="intro-art-label">A LITTLE ABOUT ME</span>
  <span className="intro-art-orbit" />
</div>
          <div className="intro-copy">
            <p className="eyebrow">01 — INTRODUCTION</p>
            <h2 className="display-title" id="intro-title">
              Intro<span>.</span>
            </h2>
            <div className="intro-card">
              <p>
                Hey, I’m <strong>Sharad Mane</strong>. I’m a passionate Software
                Developer who enjoys turning ideas into clean, scalable, and
                user-friendly software. I love solving complex problems, learning
                new technologies, and building applications that are both
                functional and enjoyable to use.
              </p>
              <p>
                From designing intuitive interfaces to developing robust backend
                systems, I enjoy working across the stack and bringing complete
                products to life.
              </p>
            </div>
          </div>
        </section>

        {/* ================= SKILLS BAND ================= */}
        <div className="skills-band" aria-label="Technologies">
          <div className="skills-track">
            {[...skills, ...skills].map((skill, index) => (
              <span className="skill-item" key={`${skill}-${index}`}>
                {skill}
                <span aria-hidden="true">✳</span>
              </span>
            ))}
          </div>
        </div>

        {/* ================= SERVICES ================= */}
        <section
          className="services-section"
          id="services"
          aria-labelledby="services-title"
        >
          <div className="services-heading section-wrap">
            <p className="eyebrow">02 — WHAT I DO</p>
            <h2 className="display-title" id="services-title">
              WHAT I
              <br />
              <span>CAN DO</span>
            </h2>
          </div>

          <div className="service-list">
            {services.map((service) => (
              <details className="service-row" key={service.number}>
                <summary>
                  <span className="service-number">{service.number}</span>
                  <span className="service-title">{service.title}</span>
                  <span className="service-arrow" aria-hidden="true">
                    ↘
                  </span>
                </summary>
                <p className="service-description">{service.description}</p>
              </details>
            ))}
          </div>
        </section>

        {/* ================= PROJECTS ================= */}
        <section
          className="projects-section section-wrap"
          id="projects"
          aria-labelledby="projects-title"
        >
          <div className="projects-heading">
            <div>
              <p className="eyebrow">03 — SELECTED WORK</p>
              <h2 className="display-title" id="projects-title">
                Projects<span>.</span>
              </h2>
            </div>
            <p className="projects-note">
              A few things I’ve built — clean interfaces, real features, shipped
              and live.
            </p>
          </div>

          <div className="project-grid">
            {projects.map((project) => (
              <article className="project-card" key={project.number}>
                <div className="project-top">
                  <span className="project-number">{project.number}</span>
                  <span className="project-type">{project.type}</span>
                </div>

                <h3 className="project-title">{project.title}</h3>
                <p className="project-description">{project.description}</p>

                <ul className="project-tags">
                  {project.tags.map((tag) => (
                    <li key={tag}>{tag}</li>
                  ))}
                </ul>

                <div className="project-actions">
                  {project.live && (
                    <a
                      href={project.live}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      LIVE ↗
                    </a>
                  )}
                  {project.code && (
                    <a
                      href={project.code}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      CODE ↗
                    </a>
                  )}
                </div>
              </article>
            ))}
          </div>

          <a className="project-link" href="#contact">
            Have a project in mind? <span aria-hidden="true">↗</span>
          </a>
        </section>
      </main>

      {/* ================= FOOTER / CONTACT ================= */}
      <footer className="contact-section" id="contact">
        <div className="contact-top section-wrap">
          <div className="contact-main">
            <p className="eyebrow">CONNECT WITH ME</p>
            <a className="contact-email" href="mailto:sharadm1012@gmail.com">
              sharadm1012@gmail.com <span aria-hidden="true">↗</span>
            </a>
            <nav className="footer-navigation" aria-label="Footer navigation">
              <a href="#home">Home</a>
              <a href="#about">About</a>
              <a href="#services">Services</a>
              <a href="#projects">Projects</a>
            </nav>
          </div>

          <div className="contact-aside">
            <h2>
              Let’s build
              <br />
              something.
            </h2>
            <p>Open to thoughtful collaborations and new opportunities.</p>
            <a className="light-button" href="mailto:sharadm1012@gmail.com">
              Get in touch <span aria-hidden="true">↗</span>
            </a>
          </div>
        </div>

        <div className="social-row section-wrap" aria-label="Social profiles">
          <a
            href="https://www.linkedin.com/in/sharad-m-97b286150"
            target="_blank"
            rel="noopener noreferrer"
          >
         <a href={whatsappLink} target="_blank" rel="noopener noreferrer">
            WHATSAPP ↗
          </a>
            LINKEDIN ↗
          </a>
          <a
            href="https://github.com/sharadm1"
            target="_blank"
            rel="noopener noreferrer"
          >
            GITHUB ↗
          </a>
          <a
            href="https://www.instagram.com/pvt.pratikkkkk?vrfl=a3ZwaWQ3b2R0Zm8="
            target="_blank"
            rel="noopener noreferrer"
          >
            INSTAGRAM ↗
          </a>
        </div>

        <div className="footer-wordmark" aria-hidden="true">
          SHARAD MANE
        </div>
        <div className="legal-row section-wrap">
          <span>© 2026 Sharad Mane. All rights reserved.</span>
          <a href="#home">Back to top ↑</a>
        </div>
      </footer>
          <a
        className="whatsapp-fab"
        href={whatsappLink}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with Sharad on WhatsApp"
      >
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
        </svg>
      </a>

      <AssistantChat />
    </div>
  )
}

export default App