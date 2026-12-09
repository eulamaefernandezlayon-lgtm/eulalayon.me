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
    const elements = document.querySelectorAll('.editorial-section, .credentials-section, .footer, .hero-copy, .portrait-wrap, .hero-foot, .capability-row, .experience-list > div, .project-work-card, .certificate-index .index-row')
    elements.forEach((element, index) => {
      element.classList.add('reveal')
      if (element.matches('.portrait-wrap')) element.classList.add('reveal-right')
      else if (element.matches('.hero-copy')) element.classList.add('reveal-left')
      else element.style.transitionDelay = `${Math.min(index % 5, 4) * 80}ms`
    })

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible')
          observer.unobserve(entry.target)
        }
      })
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' })

    elements.forEach((element) => observer.observe(element))
    return () => observer.disconnect()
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

      <section className="footer contact-footer" id="contact" style={{ '--contact-image': `url(${import.meta.env.BASE_URL}contact-workspace.png)` }}>
        <p className="section-kicker">05 / CONTACT</p>
        <div className="contact-layout">
          <div className="contact-copy">
            <h2>Have a project<br/><i>in mind?</i></h2>
            <div className="contact-intro">
              <p>I bring web development, e-commerce, SEO, and business operations together to create seamless digital experiences.</p>
              <p>I also build and improve Shopify stores, including custom Shopify app development, platform migrations, new web experiences and workflow integrations. Let’s talk about what your business needs.</p>
            </div>
            <a className="email-link" href="mailto:eulamaefernandezlayon@gmail.com">Start a conversation <ArrowUpRight size={18}/></a>
          </div>
        </div>
      </section>

      <section className="editorial-section about-section" id="about">
        <p className="section-kicker">01 / ABOUT</p>
        <div className="editorial-heading"><h2><span>Beyond websites.</span><i>Building smarter<br/>businesses.</i></h2><p>I’m a web developer with 6 years of experience turning ideas and business challenges into powerful digital solutions. From e-commerce platforms and custom web applications to SEO, business automation, and system integrations, I bring technology and business operations together.<br/><br/>I don’t just build websites. I create connected digital experiences that help businesses operate smarter, work better, and grow with purpose.</p></div>
      </section>

      <section className="editorial-section selected-work-section" id="selected-work">
        <div className="project-work" aria-labelledby="project-work-title">
          <div className="project-work-heading">
            <div><span className="section-kicker">RECENT WORK</span><h3 id="project-work-title">Built for real screens.<br/><i>Made for real shoppers.</i></h3></div>
            <p>Both storefronts adapt across desktop and mobile, with special care given to the mobile shopping experience. Their PWA features include push notifications and live order tracking, helping customers stay connected after checkout.</p>
          </div>
          <div className="project-work-grid">
            <article className="project-work-card">
              <div className="project-shot project-devices" aria-label="Responsive retail storefront shown on desktop and mobile">
                <div className="project-browser"><div className="browser-chrome"><i/><i/><i/></div><img src={`${import.meta.env.BASE_URL}projects/graphic-supplies-mobile.png`} alt="Blurred retail storefront preview in desktop browser frame" /></div>
                <div className="project-phone"><img src={`${import.meta.env.BASE_URL}projects/graphic-supplies-mobile.png`} alt="Blurred retail storefront preview in mobile frame" /></div>
              </div>
              <div className="project-card-copy"><span className="section-kicker">01 / ONLINE STORE</span><h4>Retail storefront</h4><p>A responsive e-commerce storefront for browsing specialist products on desktop and mobile.</p><ul><li>Mobile-first responsive experience</li><li>PWA push notifications</li><li>Live order tracking</li></ul></div>
            </article>
            <article className="project-work-card">
              <div className="project-shot project-devices" aria-label="Responsive grocery storefront shown on desktop and mobile">
                <div className="project-browser"><div className="browser-chrome"><i/><i/><i/></div><img src={`${import.meta.env.BASE_URL}projects/theshop-mobile.png`} alt="Blurred grocery storefront preview in desktop browser frame" /></div>
                <div className="project-phone"><img src={`${import.meta.env.BASE_URL}projects/theshop-mobile.png`} alt="Blurred grocery storefront preview in mobile frame" /></div>
              </div>
              <div className="project-card-copy"><span className="section-kicker">02 / ONLINE GROCERY</span><h4>Grocery storefront</h4><p>A convenient grocery shopping experience designed to work smoothly across screen sizes, especially mobile.</p><ul><li>Responsive mobile shopping</li><li>PWA push notifications</li><li>Live order tracking</li></ul></div>
            </article>
          </div>
          <a className="explore-creations" href="mailto:eulamaefernandezlayon@gmail.com?subject=Portfolio%20Inquiry&body=Hello%20Eula%2C%0A%0AI%20came%20across%20your%20portfolio%20and%20would%20love%20to%20learn%20more%20about%20your%20work.%0A%0ACould%20you%20share%20selected%20project%20samples%20or%20additional%20details%20about%20your%20experience%20relevant%20to%20my%20requirements%3F%0A%0AHere%20are%20a%20few%20details%20about%20what%20I%27m%20looking%20for%3A%0A%0AProject%20%2F%20Opportunity%3A%0ACompany%3A%0AWhat%20I%27d%20like%20to%20discuss%3A%0A%0AThank%20you%21">EXPLORE MY CREATIONS <ArrowUpRight size={18}/></a>
        </div>
      </section>

      <section className="editorial-section" id="capabilities">
        <p className="section-kicker">02 / CAPABILITIES</p>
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
          <p className="section-kicker">03 / CREDENTIALS</p>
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
        <p className="section-kicker">04 / EXPERIENCE</p>
        <h2 className="section-title">A practical<br/><i>perspective.</i></h2>
        <div className="experience-list">
          <div><span>APR 2026 — PRESENT</span><h3>Web Developer</h3><p>Chemtech Group · Mauritius</p></div>
          <div><span>MAY 2020 — PRESENT</span><h3>Freelance Web Developer</h3><p>Shopify, Wix and custom web projects</p></div>
          <div><span>JAN 2021 — PRESENT</span><h3>SEO Specialist</h3><p>Freelance / Project-based</p></div>
          <div><span>DEC 2024 — JAN 2026</span><h3>Customer Experience Specialist</h3><p>Infinix · Remote</p></div>
          <div><span>JUL 2021 — SEP 2023</span><h3>Virtual Assistant</h3><p>Freelance</p></div>
        </div>
      </section>

      <div className="footer-bottom"><span>© 2026 EULA MAE LAYON</span><a href="https://www.linkedin.com/in/eula-maee/" target="_blank" rel="noreferrer">LINKEDIN <ArrowUpRight size={13}/></a><span>BUILT WITH CARE</span></div>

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
