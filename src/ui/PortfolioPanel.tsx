import { AnimatePresence, motion } from 'framer-motion'
import type { MotionStyle } from 'framer-motion'
import Lenis from 'lenis'
import { ArrowDownRight, ArrowUpRight, Compass, ExternalLink, Github, Linkedin, Mail, X } from 'lucide-react'
import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { certifications, profile, projects, skills, timeline, type Stop } from '../portfolio/content'

gsap.registerPlugin(ScrollTrigger)

interface PortfolioPanelProps {
  stop: Stop | null
  onClose: () => void
}

export function PortfolioPanel({ stop, onClose }: PortfolioPanelProps) {
  const scrollRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!stop || !scrollRef.current) return
    const scrollElement = scrollRef.current
    const lenis = new Lenis({ wrapper: scrollElement, content: scrollElement.firstElementChild as HTMLElement, autoRaf: true, lerp: 0.1 })
    const syncScrollTrigger = () => ScrollTrigger.update()
    lenis.on('scroll', syncScrollTrigger)
    const title = scrollElement.querySelector('.panel-hero h2')
    const trigger = title ? ScrollTrigger.create({
      trigger: title,
      scroller: scrollElement,
      start: 'top 90%',
      once: true,
      animation: gsap.fromTo(title, { y: 12, opacity: 0.6 }, { y: 0, opacity: 1, duration: 0.7, ease: 'power2.out' }),
    }) : undefined
    return () => {
      trigger?.kill()
      lenis.off('scroll', syncScrollTrigger)
      lenis.destroy()
    }
  }, [stop])

  return (
    <AnimatePresence>
      {stop && (
        <motion.div
          className="panel-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          onPointerDown={(event) => { if (event.target === event.currentTarget) onClose() }}
        >
          <motion.aside
            className="portfolio-panel"
            style={{ '--panel-accent': stop.color } as MotionStyle}
            initial={{ opacity: 0, y: 22, scale: 0.985 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 18, scale: 0.99 }}
            transition={{ type: 'spring', damping: 27, stiffness: 260 }}
            role="dialog"
            aria-modal="true"
            aria-label={`${stop.eyebrow} — ${stop.title}`}
          >
            <header className="panel-topline">
              <span className="panel-mark"><span className="tiny-sun" /> AMAN · FIELDWORK <span className="panel-divider">/</span> {stop.label.toUpperCase()}</span>
              <button className="icon-button close-button" onClick={onClose} aria-label="Close portfolio panel"><X size={18} /></button>
            </header>
            <div className="panel-scroll" ref={scrollRef}>
              <div className="panel-content">
                <motion.div className="panel-hero" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
                  <p className="eyebrow"><span className="eyebrow-line" />{stop.eyebrow}</p>
                  <h2>{stop.title}</h2>
                  <p className="panel-intro">{stop.summary}</p>
                </motion.div>

                {stop.id === 'about' && (
                  <section className="about-card">
                    <div className="portrait-art">
                      <div className="portrait-sun" /><div className="portrait-hill hill-back" /><div className="portrait-hill hill-front" />
                      <img className="portrait-avatar" src={profile.avatar} alt={`${profile.name} GitHub profile avatar`} />
                      <span className="portrait-caption">AMAN · GITHUB</span>
                    </div>
                    <div className="about-note">
                      <span className="note-number">A NOTE FROM AMAN</span>
                      <p>I’m an MCA graduate from the University of Mysore with experience in data analytics and IoT internships. I’m interested in AI, computational biology, and building practical software that connects research with real-world needs.</p>
                      <a className="availability profile-link" href={profile.github} target="_blank" rel="noreferrer"><span /> View my GitHub profile <ArrowUpRight size={12} /></a>
                      <div className="tool-cloud about-facts">
                        <span>02 internships</span>
                        <span>08 certificates</span>
                        <span>MCA · University of Mysore</span>
                      </div>
                      <div className="about-interests"><span className="note-number">OFF-SCREEN</span><p className="panel-intro">Reading · Cycling · Trekking · Photography</p></div>
                    </div>
                  </section>
                )}

                {stop.id === 'work' && (
                  <div className="project-list">
                    {projects.map((project) => (
                      <article className="project-card" key={project.number} style={{ '--project-accent': project.accent } as React.CSSProperties}>
                        <div className="project-art" aria-hidden="true">
                          <span className="project-art-orbit orbit-one" /><span className="project-art-orbit orbit-two" />
                          <span className="project-art-shape" /><span className="project-art-spark">✳</span>
                          <span className="project-art-index">{project.number}</span>
                        </div>
                        <div className="project-info">
                          <p className="project-category">{project.category}</p>
                          <h3>{project.name}</h3>
                          <p className="project-description">{project.description}</p>
                          <div className="tag-row">{project.tags.map((tag) => <span className="tag" key={tag}>{tag}</span>)}</div>
                          <div className="project-links">
                            <a href={project.repository} target="_blank" rel="noreferrer"><Github size={12} /> Source</a>
                            {project.demo && <a href={project.demo} target="_blank" rel="noreferrer"><ExternalLink size={12} /> Live demo</a>}
                          </div>
                        </div>
                      </article>
                    ))}
                  </div>
                )}

                {stop.id === 'skills' && (
                  <section className="skills-wrap">
                    <div className="skills-list">
                      {skills.map((skill, index) => (
                        <motion.div className="skill-row" key={skill.label} initial={{ opacity: 0, x: -8 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.12 + index * 0.1 }}>
                          <div className="skill-label"><span className="skill-index">0{index + 1}</span>{skill.label}</div>
                          <p className="skill-tools">{skill.tools}</p>
                        </motion.div>
                      ))}
                    </div>
                    <div className="tool-cloud"><span>LangChain</span><span>FAISS</span><span>Google Drive API</span><span>SHA-256</span><span>CRNN</span><span>Keras</span></div>
                    <div className="certification-list">
                      <p className="note-number">CERTIFICATIONS & TRAINING</p>
                      {certifications.map((certificate) => (
                        <a href={certificate.url} key={certificate.name} target="_blank" rel="noreferrer">
                          <span><strong>{certificate.name}</strong><small>{certificate.issuer}</small></span>
                          <ArrowUpRight size={14} />
                        </a>
                      ))}
                    </div>
                  </section>
                )}

                {stop.id === 'journey' && (
                  <section className="timeline">
                    {timeline.map((item, index) => (
                      <motion.article className="timeline-item" key={item.year} initial={{ opacity: 0, x: -8 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.12 + index * 0.12 }}>
                        <span className="timeline-year">{item.year}</span>
                        <span className="timeline-dot" />
                        <div><h3>{item.title}</h3><p>{item.place}</p></div>
                      </motion.article>
                    ))}
                    <div className="timeline-end">KEEP LEARNING, KEEP BUILDING <ArrowDownRight size={14} /></div>
                  </section>
                )}

                {stop.id === 'contact' && <ContactCard />}

                <div className="panel-footer">
                  <span>Research deeply. Build thoughtfully.</span>
                  <span>AMAN <span className="footer-spark">✳</span> {new Date().getFullYear()}</span>
                </div>
              </div>
            </div>
            <div className="panel-bottomline"><span><Compass size={13} /> BACK TO THE ISLAND</span><span>ESC TO CLOSE</span></div>
          </motion.aside>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

function ContactCard() {
  return (
    <section className="contact-grid">
      <div className="contact-profile">
        <span className="note-number">GITHUB PROFILE</span>
        <div className="contact-identity"><img src={profile.avatar} alt="" /><strong>@{profile.username}</strong></div>
        <a className="send-button" href={profile.github} target="_blank" rel="noreferrer">Visit my GitHub <ArrowUpRight size={15} /></a>
        <span className="form-note">See my public repositories and get in touch through GitHub.</span>
      </div>
      <div className="contact-links">
        <a href={`mailto:${profile.email}`}><Mail size={16} /> {profile.email} <ArrowUpRight size={14} /></a>
        <a href={profile.linkedin} target="_blank" rel="noreferrer"><Linkedin size={16} /> LinkedIn <ArrowUpRight size={14} /></a>
        <a href={profile.resume} target="_blank" rel="noreferrer"><ExternalLink size={16} /> Resume <ArrowUpRight size={14} /></a>
        <a href={profile.github} target="_blank" rel="noreferrer"><Github size={16} /> GitHub <ArrowUpRight size={14} /></a>
      </div>
    </section>
  )
}
