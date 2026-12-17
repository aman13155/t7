import { AnimatePresence, motion } from 'framer-motion'
import type { MotionStyle } from 'framer-motion'
import Lenis from 'lenis'
import { ArrowDownRight, ArrowUpRight, Compass, ExternalLink, Github, Linkedin, Mail, X } from 'lucide-react'
import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { projects, skills, timeline, type Stop } from '../portfolio/content'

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
              <span className="panel-mark"><span className="tiny-sun" /> FIELD NOTES <span className="panel-divider">/</span> {stop.label.toUpperCase()}</span>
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
                    <div className="portrait-art" aria-hidden="true">
                      <div className="portrait-sun" /><div className="portrait-hill hill-back" /><div className="portrait-hill hill-front" />
                      <div className="portrait-person"><span className="person-head" /><span className="person-body" /></div>
                      <span className="portrait-caption">somewhere in the woods, probably</span>
                    </div>
                    <div className="about-note">
                      <span className="note-number">A NOTE FROM RILEY</span>
                      <p>I like a well-considered detail, a new trail, and the moment a prototype starts to feel like a place. My work sits somewhere between playful and useful — ideally both.</p>
                      <div className="availability"><span /> Available for select projects</div>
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
                            <a href={project.demo} target="_blank" rel="noreferrer"><ExternalLink size={12} /> Live demo</a>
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
                        <div className="skill-row" key={skill.label}>
                          <div className="skill-label"><span className="skill-index">0{index + 1}</span>{skill.label}<span className="skill-percent">{skill.value}%</span></div>
                          <div className="skill-track"><motion.span initial={{ scaleX: 0 }} animate={{ scaleX: skill.value / 100 }} transition={{ duration: 0.8, delay: 0.18 + index * 0.1 }} /></div>
                        </div>
                      ))}
                    </div>
                    <div className="tool-cloud"><span>React</span><span>TypeScript</span><span>Three.js</span><span>Figma</span><span>GSAP</span><span>Blender</span><span>CSS</span><span>Creative coding</span></div>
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
                    <div className="timeline-end">TO BE CONTINUED <ArrowDownRight size={14} /></div>
                  </section>
                )}

                {stop.id === 'contact' && <ContactCard />}

                <div className="panel-footer">
                  <span>Thanks for taking the scenic route.</span>
                  <span>RH <span className="footer-spark">✳</span> 2025</span>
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
  const submit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const form = new FormData(event.currentTarget)
    const subject = encodeURIComponent(String(form.get('subject') || 'A little idea'))
    const message = encodeURIComponent(String(form.get('message') || ''))
    window.location.href = `mailto:hello@rileyhart.dev?subject=${subject}&body=${message}`
  }
  return (
    <section className="contact-grid">
      <form className="contact-form" onSubmit={submit}>
        <label>Your name<input name="subject" placeholder="The name of your idea" required /></label>
        <label>A few words<textarea name="message" rows={3} placeholder="Tell me what you're dreaming up..." required /></label>
        <button className="send-button" type="submit">Write a note <ArrowUpRight size={15} /></button>
        <span className="form-note">Opens your email app — no forms lost at sea.</span>
      </form>
      <div className="contact-links">
        <a href="mailto:hello@rileyhart.dev"><Mail size={16} /> hello@rileyhart.dev <ArrowUpRight size={14} /></a>
        <a href="https://www.linkedin.com/" target="_blank" rel="noreferrer"><Linkedin size={16} /> LinkedIn <ArrowUpRight size={14} /></a>
        <a href="https://github.com/" target="_blank" rel="noreferrer"><Github size={16} /> GitHub <ArrowUpRight size={14} /></a>
      </div>
    </section>
  )
}
