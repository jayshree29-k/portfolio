import { useEffect, useState } from 'react'
import './App.css'

const skillGroups = [
  { title: 'Shopify', items: ['Shopify', 'Shopify Themes', 'Liquid', 'Shopify CLI', 'Shopify Plus', 'Shopify Flow', 'Metafields', 'Metaobjects', 'Admin API', 'Storefront API', 'GraphQL', 'Hydrogen', 'Node.js', 'Express.js', 'REST APIs', 'MongoDB'] },
  { title: 'Frontend', items: ['HTML5', 'CSS3', 'JavaScript ES6+', 'React.js', 'Tailwind CSS', 'Bootstrap', 'Responsive Design', 'DOM', 'AJAX', 'Fetch API'] },
  { title: 'Tools', items: ['Git', 'GitHub', 'Vite', 'npm', 'VS Code', 'Chrome DevTools', 'PageSpeed', 'Core Web Vitals'] },
]

const education = [
  { period: 'Running', degree: 'MCA', place: 'Rajiv Gandhi University' },
  { period: '2022 — 2025', degree: 'B.Sc. Computer Science', place: 'Vikram University', result: '7.95 CGPA' },
  { period: '2022', degree: '12th, Mathematics & Science', place: 'Digamber Jain Girls Higher Secondary School', result: '79.80%' },
  { period: '2020', degree: '10th', place: 'MP Board', result: '94%' },
]

const projects = [
  {
    title: 'Markur Beauty',
    type: 'Shopify Store',
    description: 'Shopify storefront developed and customized for the Markur Beauty brand.',
    category: ['Shopify', 'Ecommerce'],
    tags: ['Shopify', 'Storefront'],
    link: 'https://markurbeauty.com/',
    image: '/projects/markur-beauty.png',
  },
  {
    title: 'Aloha Koko & Friends',
    type: 'Shopify Store',
    description: 'Shopify storefront developed and customized for Aloha Koko & Friends.',
    category: ['Shopify', 'Ecommerce'],
    tags: ['Shopify', 'Storefront'],
    link: 'https://alohakokoandfriends.com/',
    image: '/projects/aloha-koko-and-friends.png',
  },
  {
    title: 'MSS Boutique',
    type: 'Shopify Store',
    description: 'Shopify storefront developed and customized for MSS Boutique.',
    category: ['Shopify', 'Ecommerce'],
    tags: ['Shopify', 'Storefront'],
    link: 'https://www.shopmssboutique.com/',
    image: '/projects/mss-boutique.png',
  },
  {
    title: 'Coastal E-Bike Co.',
    type: 'Shopify Store',
    description: 'Shopify storefront developed and customized for Coastal E-Bike Co.',
    category: ['Shopify', 'Ecommerce'],
    tags: ['Shopify', 'Storefront'],
    link: 'https://coastalebikeco.com/',
    image: '/projects/coastal-ebike-co.png',
  },
  {
    title: 'Haki Storm',
    type: 'Shopify Store',
    description: 'Shopify storefront developed and customized for Haki Storm.',
    category: ['Shopify', 'Ecommerce'],
    tags: ['Shopify', 'Storefront'],
    link: 'https://www.hakistorm.com/',
    image: '/projects/haki-storm.png',
  },
  {
    title: 'Wintech France',
    type: 'Shopify Store',
    description: 'Shopify storefront developed and customized for Wintech France.',
    category: ['Shopify', 'Ecommerce'],
    tags: ['Shopify', 'Storefront'],
    link: 'https://wintechfrance.com/',
    image: '/projects/wintech-france.png',
  },
  {
    title: 'SPW Kits',
    type: 'Shopify Store',
    description: 'Shopify storefront developed and customized for SPW Kits.',
    category: ['Shopify', 'Ecommerce'],
    tags: ['Shopify', 'Storefront'],
    link: 'https://spwkits.com/',
    image: '/projects/spw-kits.png',
  },
  {
    title: 'Crown & Rose',
    type: 'Shopify Store',
    description: 'Shopify storefront developed and customized for Crown & Rose.',
    category: ['Shopify', 'Ecommerce'],
    tags: ['Shopify', 'Storefront'],
    link: 'https://crownandrose.org/',
    image: '/projects/crown-and-rose.png',
  },
  {
    title: 'Shopify Theme Development',
    type: 'Shopify Store',
    description: 'Responsive fashion storefront with custom sections, product variants, cart drawer and Core Web Vitals optimization.',
    category: ['Shopify', 'Ecommerce', 'Frontend'],
    tags: ['Liquid', 'JavaScript', 'CSS'],
    preview: 1,
  },
  {
    title: 'Headless Shopify E-commerce',
    type: 'React + Shopify',
    description: 'A fast headless shopping experience with collections, product details, cart flows and Shopify GraphQL.',
    category: ['React', 'Frontend', 'Ecommerce'],
    tags: ['React', 'GraphQL', 'REST'],
    preview: 2,
  },
]

const projectFilters = ['All', 'Shopify', 'React', 'Frontend', 'Ecommerce']

const getProjectsPerPage = () => {
  if (window.matchMedia('(max-width: 580px)').matches) return 1
  if (window.matchMedia('(max-width: 900px)').matches) return 2
  return 4
}

function ProjectCard({ project }) {
  return (
    <article className="project-card">
      {project.image ? (
        <div className="mockup project-image-mockup">
          <a className="project-image-link" href={project.link} target="_blank" rel="noreferrer" aria-label={`Open ${project.title} website`}>
            <img className="project-screenshot" src={project.image} alt={`${project.title} website screenshot`} loading="lazy" />
          </a>
        </div>
      ) : (
        <div className={`mockup mockup-${project.preview}`}>
          <div className="browser-bar"><i /><i /><i /></div>
          {project.preview === 1 && <div className="store-mockup"><div className="store-nav">FASHION</div><div className="store-content"><span>NEW<br />COLLECTION</span><div className="store-product" /></div></div>}
          {project.preview === 2 && <div className="headless-mockup"><div className="headless-text"><span>FUTURE<br />COMMERCE</span></div><div className="headless-product" /></div>}
          {project.preview === 3 && <div className="resume-mockup"><div className="resume-side" /><div className="resume-lines"><i /><i /><i /><i /></div></div>}
        </div>
      )}
      <div className="project-copy">
        <small>{project.type}</small>
        <h3>{project.title}</h3>
        <p>{project.description}</p>
        <div className="tags">{project.tags.map((tag) => <span key={tag}>{tag}</span>)}</div>
        {project.link && <a className="project-link" href={project.link} target="_blank" rel="noreferrer">Visit live site ↗</a>}
      </div>
    </article>
  )
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [projectPageIndex, setProjectPageIndex] = useState(0)
  const [projectFilter, setProjectFilter] = useState('All')
  const [contactStatus, setContactStatus] = useState(null)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [projectsPerPage, setProjectsPerPage] = useState(getProjectsPerPage)
  const formspreeEndpoint = import.meta.env.VITE_FORMSPREE_ENDPOINT
  const hasConfiguredEndpoint = typeof formspreeEndpoint === 'string'
    && /^https:\/\/formspree\.io\/f\/[a-z0-9]+$/i.test(formspreeEndpoint)
  const filteredProjects = projectFilter === 'All'
    ? projects
    : projects.filter((project) => project.category.includes(projectFilter))
  const projectPageCount = Math.ceil(filteredProjects.length / projectsPerPage)

  const closeMenu = () => setMenuOpen(false)
  useEffect(() => {
    const updateProjectsPerPage = () => {
      setProjectsPerPage(getProjectsPerPage())
      setProjectPageIndex(0)
    }

    window.addEventListener('resize', updateProjectsPerPage)
    return () => window.removeEventListener('resize', updateProjectsPerPage)
  }, [])

  useEffect(() => {
    const items = document.querySelectorAll('.section, .service-grid article, .skill, .education-grid article, .project-card')
    items.forEach((item) => item.classList.add('reveal'))

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('revealed')
          observer.unobserve(entry.target)
        }
      })
    }, { threshold: 0.12 })

    items.forEach((item) => observer.observe(item))
    return () => observer.disconnect()
  }, [])

  const showPreviousProjectPage = () => {
    setProjectPageIndex((index) => (index - 1 + projectPageCount) % projectPageCount)
  }
  const showNextProjectPage = () => {
    setProjectPageIndex((index) => (index + 1) % projectPageCount)
  }
  const firstVisibleProjectIndex = projectPageIndex * projectsPerPage
  const visibleProjects = filteredProjects.slice(firstVisibleProjectIndex, firstVisibleProjectIndex + projectsPerPage)

  const handleContactSubmit = async (event) => {
    event.preventDefault()
    if (!hasConfiguredEndpoint) return

    const form = event.currentTarget
    setIsSubmitting(true)
    setContactStatus(null)

    try {
      const response = await fetch(formspreeEndpoint, {
        method: 'POST',
        headers: { Accept: 'application/json' },
        body: new FormData(form),
      })
      const result = await response.json()

      if (!response.ok) {
        const errorMessage = Array.isArray(result.errors)
          ? result.errors.map((error) => error.message).join(' ')
          : ''
        setContactStatus({
          type: 'error',
          message: errorMessage || 'Your message could not be sent. Please try again.',
        })
        return
      }

      form.reset()
      setContactStatus({ type: 'success', message: 'Thanks! Your message has been sent.' })
    } catch (error) {
      console.error('Contact form submission failed:', error)
      setContactStatus({
        type: 'error',
        message: 'Unable to send your message right now. Please try again or email me directly.',
      })
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className="portfolio-shell">
      <header className="topbar">
        <a className="brand" href="#home" aria-label="Jayshree Baraniya home">
          JAYSHREE <strong>BARANIYA</strong>
        </a>
        <button
          className="menu-button"
          type="button"
          aria-label="Toggle navigation"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span />
          <span />
        </button>
        <nav className={menuOpen ? 'nav open' : 'nav'} aria-label="Primary navigation">
          <a className="active" href="#home" onClick={closeMenu}>Home</a>
          <a href="#about" onClick={closeMenu}>About</a>
          <a href="#services" onClick={closeMenu}>Services</a>
          <a href="#skills" onClick={closeMenu}>Skills</a>
          <a href="#projects" onClick={closeMenu}>Projects</a>
          <a href="#experience" onClick={closeMenu}>Experience</a>
          <a href="#contact" onClick={closeMenu}>Contact</a>
          <a className="nav-hire" href="#contact" onClick={closeMenu}>Hire Me</a>
        </nav>
      </header>

      <main>
        <section className="hero section" id="home">
          <div className="hero-copy">
            <div className="eyebrow"><span /> Available for work</div>
            <h1>Hi, I'm <strong>Jayshree Baraniya</strong></h1>
            <h2 className="hero-title">Shopify Developer &amp; Frontend Developer</h2>
            <p>
              I build modern Shopify stores, custom themes, responsive ecommerce experiences and frontend solutions using Shopify, Liquid, React.js and modern web technologies.
            </p>
            <p className="hero-supporting-copy">Available for Shopify projects, store customization, theme development and ecommerce development opportunities.</p>
            <div className="hero-actions">
              <a className="button primary" href="#contact">Hire Me <b>↗</b></a>
              <a className="button secondary" href="#projects">View My Work</a>
              <a className="button secondary" href="/Jayshree-Baraniya-CV.pdf" target="_blank" rel="noreferrer">
                View Resume
              </a>
            </div>
            <div className="social-row" aria-label="Social and contact links">
              <a href="https://github.com/jayshree29-k" target="_blank" rel="noreferrer" aria-label="GitHub">GH</a>
              <a href="https://www.linkedin.com/in/jayshree-baraniya-021436301" target="_blank" rel="noreferrer" aria-label="LinkedIn">in</a>
              <a href="mailto:kumawatjayshree713@gmail.com" aria-label="Email">@</a>
              <a href="https://wa.me/918224851989" target="_blank" rel="noreferrer" aria-label="WhatsApp">WA</a>
            </div>
          </div>

          <div className="hero-visual">
            <div className="portrait">
              <div className="avatar-frame">
                <img className="avatar" src="/Jayshree-Baraniya-portrait.jpeg" alt="Portrait of Jayshree Baraniya" />
              </div>
            </div>
            <span className="portrait-label portrait-label-top">Shopify Developer</span>
            <span className="portrait-label portrait-label-bottom">Frontend Developer</span>
          </div>
        </section>

        <section className="section about" id="about">
          <div className="section-label"><span>ABOUT ME</span></div>
          <h2 className="about-heading">Developer focused on Shopify and ecommerce frontend work.</h2>
          <div className="about-grid">
            <div className="about-copy">
              <p>
                I am Jayshree Baraniya, a Web and Shopify Developer focused on building modern,
                responsive and business-focused ecommerce experiences.
              </p>
              <p>
                I work with Shopify development, theme customization, Liquid templates, custom sections,
                metafields, Shopify APIs, React.js, JavaScript, Git and GitHub.
              </p>
              <a className="button primary about-cta" href="#contact">Let's Work Together <b>↗</b></a>
            </div>
            <div className="about-info">
              <div><span>Role</span><strong>Junior Web / Shopify Developer</strong></div>
              <div><span>Specialization</span><strong>Shopify &amp; Frontend Development</strong></div>
              <div><span>Experience</span><strong>Since August 2025</strong></div>
              <div><span>Location</span><strong>Mandsaur, Madhya Pradesh, India</strong></div>
              <div><span>Availability</span><strong>Open to development opportunities</strong></div>
            </div>
          </div>
        </section>

        <section className="section services" id="services">
          <div className="section-label"><span>SERVICES</span></div>
          <h2>Shopify and frontend services for growing commerce brands.</h2>
          <div className="service-grid">
            <article><b>01</b><h3>Shopify Store Development</h3><p>Modern Shopify stores built around business and ecommerce requirements.</p></article>
            <article><b>02</b><h3>Shopify Theme Development</h3><p>Custom Shopify themes, sections, templates and theme customization.</p></article>
            <article><b>03</b><h3>Shopify Liquid Development</h3><p>Dynamic product pages, collection pages and custom storefront functionality.</p></article>
            <article><b>04</b><h3>Shopify Store Customization</h3><p>Custom UI, sections, layouts and functionality for Shopify stores.</p></article>
            <article><b>05</b><h3>Shopify Headless / React Store</h3><p>React-based headless Shopify storefront capabilities.</p></article>
            <article><b>06</b><h3>React Frontend Development</h3><p>Responsive and reusable frontend interfaces using React.js.</p></article>
            <article><b>07</b><h3>Ecommerce Frontend Development</h3><p>Responsive ecommerce UI focused on usability and user experience.</p></article>
            <article><b>08</b><h3>Shopify API Integrations</h3><p>Shopify APIs and GraphQL integrations for storefront features.</p></article>
            <article><b>09</b><h3>Store Optimization</h3><p>Frontend, responsive and performance-focused improvements.</p></article>
          </div>
        </section>

        <section className="agency-banner">
          <div>
            <small>SHOPIFY DEVELOPMENT</small>
            <h2>From theme customization to modern headless ecommerce.</h2>
            <p>I build flexible Shopify storefront experiences tailored to real ecommerce requirements.</p>
          </div>
          <nav aria-label="Agency services">
            <span>Shopify</span><span>Shopify Themes</span><span>Liquid</span><span>Shopify CLI</span><span>Shopify Plus</span><span>Shopify Flow</span><span>Metafields</span><span>Storefront API</span><span>GraphQL</span><span>React.js</span>
          </nav>
          <div className="banner-actions"><a className="button primary" href="#contact">Get in touch</a><a className="button secondary" href="#projects">See projects</a></div>
        </section>

        <section className="section focused">
          <div className="section-label"><span>WHY WORK WITH ME?</span></div>
          <h2>Focused, flexible and practical development support.</h2>
          <div className="focused-grid">
            <article><h3>Shopify Focused</h3><p>Strong focus on Shopify and ecommerce development.</p></article>
            <article><h3>Custom Solutions</h3><p>Solutions based on project requirements instead of generic templates.</p></article>
            <article><h3>Responsive Development</h3><p>Mobile-first interfaces that work across devices.</p></article>
            <article><h3>Modern Frontend</h3><p>React.js, JavaScript and modern frontend practices.</p></article>
            <article><h3>Clean Development</h3><p>Reusable and maintainable code for long-term updates.</p></article>
            <article><h3>Collaborative</h3><p>Clear communication and flexible project collaboration.</p></article>
          </div>
        </section>

        <section className="section skills" id="skills">
          <div className="section-label"><span>SKILLS</span></div>
          <div className="skills-heading">
            <h2>Practical skills organized around Shopify and frontend delivery.</h2>
          </div>
          <div className="skill-groups">
            {skillGroups.map((group) => (
              <article key={group.title}>
                <h3>{group.title}</h3>
                <div className="skill-tags">
                  {group.items.map((item) => <span key={item}>{item}</span>)}
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="section projects" id="projects">
          <div className="section-label"><span>FEATURED PROJECTS</span></div>
          <h2>Selected work from the current portfolio.</h2>
          <div className="project-carousel" role="region" aria-label="Projects" aria-roledescription="carousel">
            <div className="project-carousel-header">
              <p className="carousel-status" aria-live="polite">
                Showing {firstVisibleProjectIndex + 1}&ndash;{Math.min(firstVisibleProjectIndex + projectsPerPage, filteredProjects.length)} of {filteredProjects.length} projects
              </p>
              <div className="carousel-arrows">
                <button className="carousel-arrow" type="button" onClick={showPreviousProjectPage} aria-label="Previous projects">‹</button>
                <button className="carousel-arrow" type="button" onClick={showNextProjectPage} aria-label="Next projects">›</button>
              </div>
            </div>
            <div className="project-filters" role="group" aria-label="Filter projects">
              {projectFilters.map((filter) => (
                <button
                  className={projectFilter === filter ? 'active' : ''}
                  type="button"
                  key={filter}
                  onClick={() => {
                    setProjectFilter(filter)
                    setProjectPageIndex(0)
                  }}
                  aria-pressed={projectFilter === filter}
                >
                  {filter}
                </button>
              ))}
            </div>
            <div className="project-carousel-track" aria-live="polite">
              {visibleProjects.map((project) => (
                <ProjectCard project={project} key={project.title} />
              ))}
            </div>
            <div className="carousel-pagination" role="group" aria-label="Choose a project page">
              {Array.from({ length: projectPageCount }, (_, index) => (
                <button
                  className={`carousel-dot${index === projectPageIndex ? ' active' : ''}`}
                  type="button"
                  key={index}
                  onClick={() => setProjectPageIndex(index)}
                  aria-label={`Show projects ${index * projectsPerPage + 1} to ${Math.min((index + 1) * projectsPerPage, filteredProjects.length)}`}
                  aria-pressed={index === projectPageIndex}
                />
              ))}
            </div>
          </div>
        </section>

        <section className="section experience" id="experience">
          <div className="section-label"><span>EXPERIENCE</span></div>
          <h2>Professional development experience.</h2>
          <div className="experience-grid">
            <article>
              <time>Aug 2025 — Present</time>
              <h3>Junior Web Developer / Shopify Developer</h3>
              <h4>Mandasa Technologies</h4>
              <p>Developing and customizing Shopify themes with Liquid, HTML, CSS and JavaScript. Building reusable sections, product grids, sliders, variants and responsive UI components while improving storefront performance and Core Web Vitals.</p>
              <div className="tags"><span>Shopify Liquid</span><span>JavaScript</span><span>Node.js</span><span>Tailwind CSS</span></div>
            </article>
          </div>
        </section>

        <section className="section education" id="education">
          <div className="section-label"><span>EDUCATION</span></div>
          <h2>Academic <em>Background</em></h2>
          <div className="education-grid">
            {education.map((item) => (
              <article key={item.degree}>
                <time>{item.period}</time>
                <h3>{item.degree}</h3>
                <p>{item.place}</p>
                {item.result && <strong>{item.result}</strong>}
              </article>
            ))}
            <article className="certificate-card">
              <time>2025</time>
              <h3>Fintech with AI Builder</h3>
              <p>FITT, Foundation for Innovation and Technology Transfer</p>
              <strong>Certification</strong>
            </article>
          </div>
        </section>

        <section className="section workflow">
          <div className="section-label"><span>HOW I WORK</span></div>
          <h2>A clear workflow — from requirements to delivery.</h2>
          <div className="workflow-grid">
            <article><span>01</span><h3>Understand</h3><p>Understand the requirements.</p></article>
            <article><span>02</span><h3>Plan</h3><p>Plan the structure and user experience.</p></article>
            <article><span>03</span><h3>Build</h3><p>Develop with clean, reusable code.</p></article>
            <article><span>04</span><h3>Test</h3><p>Test functionality and responsiveness.</p></article>
            <article><span>05</span><h3>Deliver</h3><p>Deliver a polished, production-ready result.</p></article>
          </div>
        </section>

        <section className="agency-banner cta-banner">
          <div>
            <small>NEED A SHOPIFY CONSULTATION?</small>
            <h2>Have a Shopify store that needs customization, a new theme, custom sections, ecommerce improvements or better frontend?</h2>
          </div>
          <div className="banner-actions"><a className="button primary" href="#contact">Get in touch</a><a className="button secondary" href="tel:+918224851989">Call now</a></div>
        </section>

        <section className="section contact" id="contact">
          <div className="section-label"><span>CONTACT</span></div>
          <div className="contact-grid">
            <div>
              <h2>Let's <em>Work Together</em></h2>
              <p>I am available to discuss Shopify, frontend and ecommerce development opportunities.</p>
              <div className="contact-details">
                <a href="mailto:kumawatjayshree713@gmail.com"><b>@</b><span><small>Email</small>kumawatjayshree713@gmail.com</span></a>
                <a href="tel:+918224851989"><b>☎</b><span><small>Phone</small>+91 8224851989</span></a>
                <a href="https://wa.me/918224851989" target="_blank" rel="noreferrer"><b>WA</b><span><small>WhatsApp</small>Message on WhatsApp</span></a>
                <div><b>⌖</b><span><small>Location</small>Mandsaur, Madhya Pradesh, India</span></div>
              </div>
            </div>
            <form action={hasConfiguredEndpoint ? formspreeEndpoint : undefined} method="POST" onSubmit={handleContactSubmit}>
              <input type="hidden" name="_subject" value="New portfolio contact form message" />
              <label><span>Name</span><input type="text" name="name" placeholder="Your name" autoComplete="name" required /></label>
              <label><span>Email</span><input type="email" name="email" placeholder="Your email address" autoComplete="email" required /></label>
              <label className="full"><span>Project Type</span>
                <select name="projectType" defaultValue="">
                  <option value="" disabled>Select a project type</option>
                  <option>Shopify theme development</option>
                  <option>Shopify store customization</option>
                  <option>React frontend development</option>
                  <option>Headless Shopify ecommerce</option>
                  <option>Other</option>
                </select>
              </label>
              <label className="full"><span>Message</span><textarea name="message" rows="5" placeholder="Tell me a little about your project" required /></label>
              {contactStatus && <p className={`form-status ${contactStatus.type}`} role="status">{contactStatus.message}</p>}
              {!hasConfiguredEndpoint && (
                <p className="form-status error" role="status">
                  The contact form is not configured yet. Please email <a href="mailto:kumawatjayshree713@gmail.com">me directly</a>.
                </p>
              )}
              <button className="button primary" type="submit" disabled={!hasConfiguredEndpoint || isSubmitting}>
                {isSubmitting ? 'Sending…' : 'Send message'} <b>↗</b>
              </button>
            </form>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="footer-content">
          <div className="footer-intro">
            <a className="footer-brand" href="#home">Jayshree Baraniya</a>
            <p>Junior Web Developer | Shopify Developer | Frontend Developer</p>
            <p>Building modern Shopify stores, ecommerce experiences and responsive web solutions.</p>
          </div>
          <div><h3>Navigation</h3><a href="#home">Home</a><a href="#about">About</a><a href="#services">Services</a><a href="#skills">Skills</a><a href="#projects">Projects</a><a href="#experience">Experience</a><a href="#education">Education</a><a href="#contact">Contact</a></div>
          <div><h3>Expertise</h3><span>Shopify</span><span>Liquid</span><span>React.js</span><span>JavaScript</span><span>Responsive UI</span><span>Git &amp; GitHub</span></div>
          <div><h3>Connect</h3><a href="https://github.com/jayshree29-k" target="_blank" rel="noreferrer">GitHub</a><a href="https://www.linkedin.com/in/jayshree-baraniya-021436301" target="_blank" rel="noreferrer">LinkedIn</a><a href="mailto:kumawatjayshree713@gmail.com">Email</a><a href="https://wa.me/918224851989" target="_blank" rel="noreferrer">WhatsApp</a><a href="/Jayshree-Baraniya-CV.pdf" target="_blank" rel="noreferrer">View Resume</a></div>
        </div>
        <div className="footer-bottom">
          <p>© 2026 Jayshree Baraniya. All rights reserved.</p>
          <a href="#home" aria-label="Back to top">↑</a>
        </div>
      </footer>
    </div>
  )
}

export default App
