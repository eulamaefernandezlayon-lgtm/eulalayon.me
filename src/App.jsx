import { useEffect, useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowDown, ArrowLeft, ArrowRight, ArrowUpRight, Linkedin, Moon, Sun, X } from 'lucide-react'

const certificates = [
  {
    title: 'Back-End Development and APIs',
    category: 'BACK-END DEVELOPMENT',
    date: '03 SEPTEMBER 2026',
    hours: 'Approximately 300 hours',
    file: '/certificates/back-end-development-and-apis.pdf',
    verify: 'https://freecodecamp.org/certification/eulamaelayon/back-end-development-and-apis-v9',
    number: '01',
  },
  {
    title: 'Front-End Development Libraries',
    category: 'FRONTEND DEVELOPMENT',
    date: '03 SEPTEMBER 2026',
    hours: 'Approximately 300 hours',
    file: '/certificates/front-end-development-libraries.pdf',
    verify: 'https://freecodecamp.org/certification/eulamaelayon/front-end-development-libraries-v9',
    number: '02',
  },
  {
    title: 'JavaScript',
    category: 'PROGRAMMING',
    date: '03 SEPTEMBER 2026',
    hours: 'Approximately 300 hours',
    file: '/certificates/javascript.pdf',
    verify: 'https://freecodecamp.org/certification/eulamaelayon/javascript-v9',
    number: '03',
  },
  {
    title: 'Python',
    category: 'PROGRAMMING',
    date: '03 SEPTEMBER 2026',
    hours: 'Approximately 300 hours',
    file: '/certificates/python.pdf',
    verify: 'https://freecodecamp.org/certification/eulamaelayon/python-v9',
    number: '04',
  },
  {
    title: 'Relational Database',
    category: 'DATABASES',
    date: '03 SEPTEMBER 2026',
    hours: 'Approximately 300 hours',
    file: '/certificates/relational-database.pdf',
    verify: 'https://freecodecamp.org/certification/eulamaelayon/relational-databases-v9',
    number: '05',
  },
  {
    title: 'Responsive Web Design',
    category: 'WEB DESIGN',
    date: '03 SEPTEMBER 2026',
    hours: 'Approximately 300 hours',
    file: '/certificates/responsive-web-design.pdf',
    verify: 'https://freecodecamp.org/certification/eulamaelayon/responsive-web-design-v9',
    number: '06',
  },
]

function App() {
  const [dark, setDark] = useState(false)
  const [active, setActive] = useState(0)
  const [selected, setSelected] = useState(null)
  const current = certificates[active]

  useEffect(() => {
    const isSmallScreen = window.matchMedia('(max-width: 680px)').matches
    const elements = document.querySelectorAll('.editorial-section, .credentials-section, .footer, .hero-copy, .portrait-wrap, .hero-foot, .capability-row, .experience-list > div, .project-work-card, .certificate-index .index-row')
    const aboutSection = document.querySelector('#about')
    elements.forEach((element, index) => {
      element.classList.add('reveal')
      if (element.matches('.portrait-wrap')) element.classList.add('reveal-right')
      else if (element.matches('.hero-copy')) element.classList.add('reveal-left')
      else element.style.transitionDelay = `${Math.min(index % 5, 4) * 80}ms`
    })

    aboutSection?.classList.add('motion-ready')
    // Commit the masked start state before observing; this also works when the
    // About section is already inside the viewport on initial page load.
    if (aboutSection) void aboutSection.offsetHeight

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible')
          if (entry.target.id === 'about') observer.unobserve(entry.target)
        } else if (entry.target.id !== 'about') {
          entry.target.classList.remove('is-visible')
        }
      })
    }, { threshold: isSmallScreen ? 0.03 : 0.12, rootMargin: isSmallScreen ? '0px 0px -20px 0px' : '0px 0px -40px 0px' })

    elements.forEach((element) => observer.observe(element))
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    const handleSectionKeys = (event) => {
      if (!['ArrowDown', 'ArrowUp', 'PageDown', 'PageUp'].includes(event.key) || event.repeat) return
      if (document.querySelector('.modal-backdrop')) return
      if (event.target instanceof HTMLElement && event.target.closest('input, textarea, select, [contenteditable="true"]')) return

      const sections = [...document.querySelectorAll('.site > section')]
      if (!sections.length) return

      const header = document.querySelector('.topbar')
      const stickyOffset = header && getComputedStyle(header).position === 'sticky' ? header.getBoundingClientRect().height + 12 : 12
      const movingForward = event.key === 'ArrowDown' || event.key === 'PageDown'
      const viewportAnchor = stickyOffset + (window.innerHeight - stickyOffset) * 0.45
      let currentIndex = sections.findIndex((section) => {
        const bounds = section.getBoundingClientRect()
        return bounds.top <= viewportAnchor && bounds.bottom > viewportAnchor
      })

      if (currentIndex === -1) {
        const firstBounds = sections[0].getBoundingClientRect()
        const lastBounds = sections[sections.length - 1].getBoundingClientRect()
        if (viewportAnchor < firstBounds.top) {
          if (!movingForward) return
          currentIndex = 0
        } else if (viewportAnchor >= lastBounds.bottom) {
          if (movingForward) return
          currentIndex = sections.length - 1
        } else {
          currentIndex = sections.reduce((nearest, section, index) => {
            const bounds = section.getBoundingClientRect()
            const distance = Math.min(Math.abs(viewportAnchor - bounds.top), Math.abs(viewportAnchor - bounds.bottom))
            return distance < nearest.distance ? { index, distance } : nearest
          }, { index: 0, distance: Infinity }).index
        }
      }

      const targetIndex = currentIndex + (movingForward ? 1 : -1)
      if (targetIndex < 0 || targetIndex >= sections.length) return

      event.preventDefault()
      const target = sections[targetIndex]
      const top = window.scrollY + target.getBoundingClientRect().top - stickyOffset
      window.scrollTo({ top: Math.max(0, top), behavior: 'smooth' })
    }

    window.addEventListener('keydown', handleSectionKeys)
    return () => window.removeEventListener('keydown', handleSectionKeys)
  }, [])

  const move = (direction) => setActive((value) => (value + direction + certificates.length) % certificates.length)

  return (
    <main className={dark ? 'site dark' : 'site'}>
      <header className="topbar">
        <div className="header-brand-block">
          <a className="wordmark" href="#home">EULA MAE LAYON</a>
          <div className="header-contact" aria-label="Contact links">
            <a href="mailto:eulamaefernandezlayon@gmail.com">eulamaefernandezlayon@gmail.com</a>
          </div>
        </div>
        <nav>
          <a href="#about">ABOUT</a>
          <a href="#capabilities">CAPABILITIES</a>
          <a href="#credentials">CREDENTIALS</a>
          <a href="#contact">CONTACT</a>
        </nav>
        <div className="header-actions">
          <button className="theme-toggle" onClick={() => setDark(!dark)} aria-label="Toggle color theme">
            {dark ? <Sun size={16} /> : <Moon size={16} />}
          </button>
          <a className="header-linkedin" href="https://www.linkedin.com/in/eula-maee/" target="_blank" rel="noreferrer"><Linkedin size={15} strokeWidth={2.2}/> <span>LINKEDIN</span> <ArrowUpRight size={12}/></a>
        </div>
      </header>

      <section className="hero" id="home">
        <div className="hero-systems-art" aria-hidden="true">
          <svg className="systems-route" viewBox="0 0 1200 760" preserveAspectRatio="none">
            <path className="route-main" d="M-40 560 C120 560 120 250 310 250 H520 C650 250 630 450 790 450 H1030 C1120 450 1120 180 1260 180" />
            <path className="route-branch" d="M310 250 C430 250 400 100 560 100 H760" />
            <path className="route-branch" d="M790 450 C900 450 900 620 1040 620 H1240" />
            <circle cx="310" cy="250" r="7"/><circle cx="560" cy="100" r="7"/><circle cx="790" cy="450" r="7"/><circle cx="1040" cy="620" r="7"/>
          </svg>
        </div>
        <div className="hero-copy">
          <p className="eyebrow">FULL-STACK DEVELOPMENT / E-COMMERCE / SYSTEMS INTEGRATION</p>
          <h1><span>Web</span><em>Developer.</em></h1>
          <p className="intro">I build web applications and e-commerce experiences that connect thoughtful user interfaces with practical business operations.</p>
          <div className="hero-actions">
            <a className="button dark-button" href="#credentials">EXPLORE CREDENTIALS <ArrowUpRight size={16}/></a>
            <a className="text-link" href="#about">A LITTLE ABOUT ME</a>
          </div>
        </div>
        <div className="portrait-wrap">
          <div className="portrait-orbit" />
          <img src={`${import.meta.env.BASE_URL}profilephoto-hd.png`} alt="Portrait of Eula Mae Layon" className="portrait" />
        </div>
        <div className="hero-foot"><span>WORKING WITH DIGITAL PRODUCTS & BUSINESS SYSTEMS</span><a href="#about">SCROLL <ArrowDown size={14}/></a></div>
      </section>

      <section className="editorial-section about-section" id="about">
        <p className="section-kicker">ABOUT</p>
        <div className="editorial-heading"><h2 aria-label="Beyond websites. Building smarter businesses."><span className="about-headline-mask" aria-hidden="true" style={{ '--line-index': 0 }}><span className="about-headline-reveal">Beyond websites.</span></span><i aria-hidden="true"><span className="about-headline-mask" style={{ '--line-index': 1 }}><span className="about-headline-reveal">Building <span className="smarter-word">smarter</span></span></span><span className="about-headline-mask" style={{ '--line-index': 2 }}><span className="about-headline-reveal">businesses.</span></span></i></h2><div className="about-copy"><p>I’m a web developer with <strong className="about-highlight">6 years</strong> of experience turning ideas and business challenges into powerful digital solutions. From <strong className="about-highlight">e-commerce</strong> platforms and <strong className="about-highlight">custom web applications</strong> to <strong className="about-highlight">SEO</strong>, <strong className="about-highlight">business automation</strong>, and <strong className="about-highlight">system integrations</strong>, I bring technology and business operations together.</p><p>I don’t just build websites. I create connected digital experiences that help businesses operate smarter, work better, and grow with purpose.</p></div></div>
      </section>

      <section className="editorial-section selected-work-section" id="selected-work">
        <div className="project-work" aria-labelledby="project-work-title">
          <div className="project-work-heading">
            <div><span className="section-kicker">RECENT WORK</span><h3 id="project-work-title">Built for real screens.<br/><i>Made for real shoppers.</i></h3></div>
            <p>The retail and grocery storefronts adapt across desktop and mobile, with special care given to the mobile shopping experience. Their PWA features include push notifications and live order tracking, helping customers stay connected after checkout.</p>
          </div>
          <article className="eultra-feature" aria-labelledby="eultra-title">
            <div className="eultra-preview">
              <div className="eultra-browser"><div className="browser-chrome"><i/><i/><i/></div><img src={`${import.meta.env.BASE_URL}projects/eultra-desktop.jpg`} width="1800" height="1125" loading="lazy" alt="EULTRA Shopify theme homepage on desktop, with the headline The art of quiet luxury" /></div>
              <div className="eultra-phone"><img src={`${import.meta.env.BASE_URL}projects/eultra-phone.jpg`} width="780" height="1688" loading="lazy" alt="EULTRA Shopify theme homepage on a phone" /></div>
            </div>
            <div className="eultra-copy">
              <span className="section-kicker">SHOPIFY THEME</span>
              <h4 id="eultra-title">EULTRA</h4>
              <p className="eultra-credit">Designed &amp; created by me</p>
              <p>An editorial Shopify theme I created for fashion, furniture, beauty and jewelry stores.</p>
              <ul><li>Three styles: EULTRA, Atelier and Aurelle</li><li>Light and dark modes</li><li>Editable in Shopify’s Theme Editor</li></ul>
            </div>
          </article>
          <div className="project-work-grid">
            <article className="project-work-card">
              <div className="project-shot project-devices" aria-label="Responsive retail storefront shown on desktop and mobile">
                <div className="project-browser"><div className="browser-chrome"><i/><i/><i/></div><img src={`${import.meta.env.BASE_URL}projects/graphic-supplies-mobile.png`} alt="Blurred retail storefront preview in desktop browser frame" /></div>
                <div className="project-phone"><img src={`${import.meta.env.BASE_URL}projects/graphic-supplies-mobile.png`} alt="Blurred retail storefront preview in mobile frame" /></div>
              </div>
              <div className="project-card-copy"><span className="section-kicker">ONLINE STORE</span><h4>Retail storefront</h4><p>A responsive e-commerce storefront for browsing specialist products on desktop and mobile.</p><ul><li>Mobile-first responsive experience</li><li>PWA push notifications</li><li>Live order tracking</li></ul></div>
            </article>
            <article className="project-work-card">
              <div className="project-shot project-devices" aria-label="Responsive grocery storefront shown on desktop and mobile">
                <div className="project-browser"><div className="browser-chrome"><i/><i/><i/></div><img src={`${import.meta.env.BASE_URL}projects/theshop-mobile.png`} alt="Blurred grocery storefront preview in desktop browser frame" /></div>
                <div className="project-phone"><img src={`${import.meta.env.BASE_URL}projects/theshop-mobile.png`} alt="Blurred grocery storefront preview in mobile frame" /></div>
              </div>
              <div className="project-card-copy"><span className="section-kicker">ONLINE GROCERY</span><h4>Grocery storefront</h4><p>A convenient grocery shopping experience designed to work smoothly across screen sizes, especially mobile.</p><ul><li>Responsive mobile shopping</li><li>PWA push notifications</li><li>Live order tracking</li></ul></div>
            </article>
          </div>
          <a className="explore-creations" href="mailto:eulamaefernandezlayon@gmail.com?subject=Portfolio%20Inquiry&body=Hello%20Eula%2C%0A%0AI%20came%20across%20your%20portfolio%20and%20would%20love%20to%20learn%20more%20about%20your%20work.%0A%0ACould%20you%20share%20selected%20project%20samples%20or%20additional%20details%20about%20your%20experience%20relevant%20to%20my%20requirements%3F%0A%0AHere%20are%20a%20few%20details%20about%20what%20I%27m%20looking%20for%3A%0A%0AProject%20%2F%20Opportunity%3A%0ACompany%3A%0AWhat%20I%27d%20like%20to%20discuss%3A%0A%0AThank%20you%21">EXPLORE MY CREATIONS <ArrowUpRight size={18}/></a>
        </div>
      </section>

      <section className="editorial-section" id="capabilities">
        <p className="section-kicker">CAPABILITIES</p>
        <h2 className="section-title">The work I <i>do.</i></h2>
        <div className="capability-list">
          {[
            ['01', 'Frontend development', 'Responsive interfaces built with React, Vue.js and Bootstrap, with attention to usability, accessibility and consistent behavior across screen sizes.'],
            ['02', 'Backend development', 'Web applications, APIs and server-side features using PHP, Laravel, CodeIgniter and the TALL stack, supported by SQL data models.'],
            ['03', 'E-commerce & platform migration', 'Shopify and Wix storefronts, including moving Shopify stores to custom websites. I work across storefront structure, product and content migration, integrations and launch checks to help preserve the customer experience through the transition.'],
            ['04', 'Systems & workflow integration', 'Connecting web stores and business tools with SQL, Microsoft Dynamics 365 Business Central, Azure and third-party services to reduce manual handoffs and keep data moving between systems.'],
            ['05', 'SEO & digital optimization', 'Technical SEO, keyword research, analytics and content improvements that support discoverability and help teams make informed updates.'],
          ].map(([n, title, detail]) => <div className="capability-row" key={n}><span>{n}</span><h3>{title}</h3><p>{detail}</p><ArrowUpRight size={18}/></div>)}
        </div>
      </section>

      <section className="credentials-section" id="credentials">
        <div className="credentials-head">
          <p className="section-kicker">CREDENTIALS</p>
        </div>
        <div className="credentials-title-row"><div className="credentials-quote"><h2>A mind in<br/><i>constant making.</i></h2><p>Always exploring, always experimenting, always finding something new.</p></div><span>06 CERTIFICATES<br/>FREECODECAMP / 2026</span></div>

        <div className="carousel-shell">
          <div className="carousel-stage">
            <button className="carousel-arrow prev" onClick={() => move(-1)} aria-label="Previous certificate"><ArrowLeft size={19}/></button>
            <AnimatePresence mode="wait">
              <motion.button
                key={current.number}
                className="certificate-card"
                onClick={() => setSelected(current)}
                initial={{ opacity: 0, x: 35, rotate: 1.5 }}
                animate={{ opacity: 1, x: 0, rotate: 0 }}
                exit={{ opacity: 0, x: -35, rotate: -1.5 }}
                transition={{ duration: 0.35, ease: 'easeOut' }}
                whileHover={{ y: -7, rotate: -0.6 }}
              >
                <div className="certificate-paper">
                  <img
                    className="certificate-original"
                    src={`${import.meta.env.BASE_URL}certificate-previews/${current.file.split('/').pop().replace('.pdf', '.jpg')}`}
                    alt={`${current.title} certificate issued to Eula Mae Fernandez Layon`}
                  />
                </div>
                <span className="card-open-hint">SELECT TO VIEW ORIGINAL <ArrowUpRight size={14}/></span>
              </motion.button>
            </AnimatePresence>
            <button className="carousel-arrow next" onClick={() => move(1)} aria-label="Next certificate"><ArrowRight size={19}/></button>
          </div>
          <div className="carousel-info">
            <div><span className="section-kicker">{current.number} / 06 — {current.category}</span><h3>{current.title}</h3><p>{current.date} <span>·</span> {current.hours}</p></div>
            <div className="carousel-controls"><span className="counter">{String(active + 1).padStart(2, '0')} <i>/</i> 06</span><div className="dots">{certificates.map((c, i) => <button key={c.number} className={i === active ? 'dot active' : 'dot'} onClick={() => setActive(i)} aria-label={`Go to certificate ${i + 1}`}/>)}</div></div>
          </div>
        </div>
        <div className="certificate-index">
          {certificates.map((c, i) => <a key={c.number} className={i === active ? 'index-row active' : 'index-row'} href={c.verify} target="_blank" rel="noreferrer"><span>{c.number}</span><strong>{c.title}</strong><span>{c.category}</span><ArrowUpRight size={16}/></a>)}
        </div>
      </section>

      <section className="editorial-section experience-section" id="experience">
        <p className="section-kicker">EXPERIENCE</p>
        <h2 className="section-title">A practical<br/><i>perspective.</i></h2>
        <div className="experience-list">
          <div><span>APR 2026 — PRESENT</span><h3>Web Developer</h3><p>Chemtech Group · Mauritius</p></div>
          <div><span>MAY 2020 — PRESENT</span><h3>Freelance Web Developer</h3><p>Shopify, Wix and custom web projects</p></div>
          <div><span>JAN 2021 — PRESENT</span><h3>SEO Specialist</h3><p>Freelance / Project-based</p></div>
          <div><span>DEC 2024 — JAN 2026</span><h3>Customer Experience Specialist</h3><p>Infinix · Remote</p></div>
          <div><span>JUL 2021 — SEP 2023</span><h3>Virtual Assistant</h3><p>Freelance</p></div>
        </div>
      </section>

      <section className="footer contact-footer" id="contact" style={{ '--contact-image': `url(${import.meta.env.BASE_URL}contact-workspace.png)` }}>
        <p className="section-kicker">CONTACT</p>
        <div className="contact-layout">
          <div className="contact-copy">
            <h2>Have an idea?<br/><i>Let’s make it happen.</i></h2>
            <a className="email-link" href="mailto:eulamaefernandezlayon@gmail.com?subject=Tell%20me%20about%20your%20project">Tell me about your project <ArrowUpRight size={18}/></a>
            <div className="contact-intro">
              <p>I bring together web development, e-commerce, SEO, and business technology to create digital experiences that do more than look good — they help businesses work smarter and grow.</p>
              <p>From Shopify storefronts and custom applications to platform migrations, SaaS solutions, and workflow integrations, I build connected systems around the way your business operates.</p>
              <p>Whether you're looking to launch something new, improve an existing platform, or streamline your operations, let's turn your ideas into practical digital solutions.</p>
            </div>
          </div>
        </div>
      </section>

      <div className="footer-bottom"><span>© 2020 EULA MAE LAYON</span><a href="https://www.linkedin.com/in/eula-maee/" target="_blank" rel="noreferrer">LINKEDIN <ArrowUpRight size={13}/></a><span>BUILT WITH CARE</span></div>

      <AnimatePresence>
        {selected && <motion.div className="modal-backdrop" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setSelected(null)}>
          <motion.div className="certificate-modal" initial={{ opacity: 0, y: 24, scale: 0.97 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 16, scale: 0.98 }} onClick={(e) => e.stopPropagation()}>
            <div className="modal-top"><div><span className="section-kicker">FREECODECAMP / CERTIFICATE</span><h3>{selected.title}</h3></div><button className="close-button" onClick={() => setSelected(null)} aria-label="Close preview"><X/></button></div>
            <img
              className="selected-certificate-image"
              src={`${import.meta.env.BASE_URL}certificate-previews/${selected.file.split('/').pop().replace('.pdf', '.jpg')}`}
              alt={`${selected.title} certificate issued to Eula Mae Fernandez Layon`}
            />
            <div className="modal-bottom"><span>{selected.date} · {selected.hours}</span><a href={selected.verify} target="_blank" rel="noreferrer">VERIFY CREDENTIAL <ArrowUpRight size={15}/></a></div>
          </motion.div>
        </motion.div>}
      </AnimatePresence>
    </main>
  )
}

export default App
