import { ArrowDown, ArrowDownRight, ArrowUpRight, Github, Linkedin, Mail } from 'lucide-react'
import type { CSSProperties } from 'react'
import { certifications, profile, projects, skills, timeline } from './portfolio/content'

const focusAreas = ['Applied AI', 'Computational biology', 'Product engineering']

export default function App() {
  return (
    <main className="portfolio-site">
      <header className="site-header">
        <a className="site-brand" href="#top" aria-label="Aman, home"><span className="brand-mark">A.</span><span>AMAN <i>/</i> PORTFOLIO</span></a>
        <nav className="site-nav" aria-label="Main navigation">
          <a href="#work">Work</a>
          <a href="#about">About</a>
          <a href="#contact">Contact</a>
        </nav>
        <a className="availability-pill" href={`mailto:${profile.email}`}><span /> Open to opportunities</a>
      </header>

      <section className="hero-section" id="top">
        <div className="hero-copy">
          <p className="section-eyebrow"><span>01</span> INDEPENDENT THINKER · CURIOUS BUILDER</p>
          <h1>Research to<br /><span>real-world</span><br />systems<span className="hero-period">.</span></h1>
          <p className="hero-description">I’m Aman — an AI and software developer drawn to ambitious questions, thoughtful engineering, and technology that makes a difference.</p>
          <div className="hero-actions">
            <a className="button-primary" href="#work">Explore selected work <ArrowDownRight size={16} /></a>
            <a className="text-link" href={profile.resume} target="_blank" rel="noreferrer">View résumé <ArrowUpRight size={15} /></a>
          </div>
          <div className="hero-focus">
            {focusAreas.map((area, index) => <span key={area}><i>0{index + 1}</i>{area}</span>)}
          </div>
        </div>
        <div className="hero-art" aria-label="Abstract illustration of connected research ideas" role="img">
          <div className="art-grid" />
          <div className="art-orbit orbit-outer" />
          <div className="art-orbit orbit-inner" />
          <div className="art-center"><span>IDEA</span><b>→</b><span>IMPACT</span></div>
          <div className="art-node node-top">AI<span>01</span></div>
          <div className="art-node node-left">DATA<span>02</span></div>
          <div className="art-node node-right">LIFE SCIENCE<span>03</span></div>
          <div className="art-node node-bottom">SOFTWARE<span>04</span></div>
          <p className="art-caption">CURIOSITY, MADE USEFUL <span>12° 18′ N</span></p>
          <span className="art-star star-one">✳</span><span className="art-star star-two">✳</span>
        </div>
        <div className="hero-bottom"><span>BASED IN KARNATAKA, INDIA</span><a href="#work">SCROLL TO EXPLORE <ArrowDown size={13} /></a><span>AVAILABLE WORLDWIDE</span></div>
      </section>

      <section className="work-section content-section" id="work">
        <div className="section-heading">
          <div><p className="section-eyebrow"><span>02</span> SELECTED WORK · 2025—26</p><h2>Built to <em>matter.</em></h2></div>
          <p>A few experiments and tools at the intersection of machine learning, research, and useful software.</p>
        </div>
        <div className="project-grid">
          {projects.map((project, index) => (
            <article className="work-card" key={project.number} style={{ '--project-accent': project.accent } as CSSProperties}>
              <div className={`work-visual work-visual-${index + 1}`} aria-hidden="true">
                <span className="visual-index">{project.number} / 06</span>
                <span className="visual-symbol">{['◉', '⌘', '✳', '⬡', '↗', '⌁'][index]}</span>
                <span className="visual-label">{project.category.split(' · ')[0]}</span>
                <span className="visual-line" />
              </div>
              <div className="work-card-content">
                <p className="work-category">{project.category}</p>
                <h3>{project.name}<span>{project.number}</span></h3>
                <p className="work-description">{project.description}</p>
                <div className="work-tags">{project.tags.map((tag) => <span key={tag}>{tag}</span>)}</div>
                <div className="work-links">
                  <a href={project.repository} target="_blank" rel="noreferrer"><Github size={14} /> Source code <ArrowUpRight size={13} /></a>
                  {project.demo && <a href={project.demo} target="_blank" rel="noreferrer">Live demo <ArrowUpRight size={13} /></a>}
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="about-section content-section" id="about">
        <div className="about-heading">
          <p className="section-eyebrow"><span>03</span> A LITTLE ABOUT ME</p>
          <h2>Good work starts<br />with <em>good questions.</em></h2>
        </div>
        <div className="about-content">
          <p className="about-lede">I’m an MCA graduate from the University of Mysore, with hands-on experience in data analytics and IoT. I like exploring how AI and data can help us understand complex problems — from biological systems to everyday workflows.</p>
          <div className="about-columns">
            <div className="about-column"><h3>What I work with</h3>{skills.map((skill) => <div className="skill-entry" key={skill.label}><span>{skill.label}</span><p>{skill.tools}</p></div>)}</div>
            <div className="about-column"><h3>Where I’ve been</h3><div className="timeline-list">{timeline.map((item) => <article key={item.year}><span>{item.year}</span><div><h4>{item.title}</h4><p>{item.place}</p></div></article>)}</div></div>
          </div>
          <div className="cert-row"><span>ALWAYS LEARNING</span>{certifications.slice(0, 3).map((certificate) => <a href={certificate.url} key={certificate.name} target="_blank" rel="noreferrer">{certificate.name}<ArrowUpRight size={13} /></a>)}</div>
        </div>
      </section>

      <section className="contact-section content-section" id="contact">
        <div className="contact-copy"><p className="section-eyebrow"><span>04</span> HAVE A GOOD ONE IN MIND?</p><h2>Let’s make<br /><em>it useful.</em></h2><a className="button-primary" href={`mailto:${profile.email}`}>Say hello <Mail size={15} /></a></div>
        <div className="contact-details"><p>Open to thoughtful projects, research conversations, and opportunities to build something that matters.</p><a href={`mailto:${profile.email}`}>{profile.email}<ArrowUpRight size={15} /></a><div className="social-links"><a href={profile.github} target="_blank" rel="noreferrer"><Github size={16} /> GitHub</a><a href={profile.linkedin} target="_blank" rel="noreferrer"><Linkedin size={16} /> LinkedIn</a></div></div>
        <span className="contact-mark">A.</span>
      </section>

      <footer className="site-footer"><a className="site-brand" href="#top"><span className="brand-mark">A.</span><span>MADE WITH INTENTION.</span></a><span>© {new Date().getFullYear()} AMAN · KARNATAKA, INDIA</span><a href="#top">BACK TO TOP ↑</a></footer>
    </main>
  )
}
