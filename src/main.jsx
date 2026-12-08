import React from 'react'
import { createRoot } from 'react-dom/client'
import { useEffect, useRef, useState } from 'react'
import { ArrowLeft, ArrowRight, MapPin, Moon, Sun, ChevronRight, ChevronDown, FileText } from 'lucide-react'
import './styles.css'
import ToothMascot from './ToothMascot'

const intro = `Dentist | BDS Graduate from the Faculty of Dentistry, Assiut University | Class of 2025. A dedicated dentist with a strong passion for Pediatric Dentistry, currently working as a Resident Dentist in the Department of Pediatric Dentistry at Assiut University Hospital of Oral and Dental Medicine. Committed to advancing clinical skills, providing compassionate patient-centered care, and developing expertise in pediatric dental treatment through continuous learning and hands-on clinical experience.`
const pulpotomyImages = ['/cases/badlydestructed.jpeg', '/cases/pulpotomy-2.jpg', '/cases/pulpotomy-3.jpg']
const caseSections = ['Pulpotomy', 'Pulpectomy', 'MTA Pulpotomy', 'Apexification', 'Revascularisation', 'Anteriors']

function App() {
  const [darkMode, setDarkMode] = useState(false)
  const [portraitReady, setPortraitReady] = useState(true)
  const [avatarReady, setAvatarReady] = useState(true)
  const [activeCase, setActiveCase] = useState(null)
  const [caseReady, setCaseReady] = useState(false)
  const [caseImage, setCaseImage] = useState(0)
  const [caseImageReady, setCaseImageReady] = useState(true)
  const [caseTouchStart, setCaseTouchStart] = useState(null)
  const caseSectionRef = useRef(null)

  useEffect(() => {
    if (!activeCase) return
    setCaseReady(false)
    const timer = window.setTimeout(() => setCaseReady(true), 1000)
    window.setTimeout(() => caseSectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 50)
    return () => window.clearTimeout(timer)
  }, [activeCase])

  const openPulpotomy = (event) => {
    event.currentTarget.closest('details')?.removeAttribute('open')
    setCaseImage(0)
    setCaseImageReady(true)
    setActiveCase('pulpotomy')
  }

  const moveCaseImage = (direction) => {
    setCaseImage((current) => (current + direction + pulpotomyImages.length) % pulpotomyImages.length)
    setCaseImageReady(true)
  }

  const finishCaseSwipe = (event) => {
    if (caseTouchStart === null) return
    const distance = event.changedTouches[0].clientX - caseTouchStart
    if (Math.abs(distance) > 45) moveCaseImage(distance < 0 ? 1 : -1)
    setCaseTouchStart(null)
  }

  return (
    <main className={`site-shell ${darkMode ? 'dark-mode' : ''}`}>
      <header className="topbar">
        <button className="brand" aria-label="Back to profile">
          <span className="brand-avatar">
            {avatarReady && <img src="/mahmoud-avatar.webp" alt="Mahmoud Waled El Prince" onError={() => setAvatarReady(false)} />}
            {!avatarReady && <span>MW</span>}
          </span>
          <span className="brand-name">Mahmoud Waled El Prince</span>
          <svg className="tooth-mark" viewBox="0 0 100 130" aria-hidden="true">
            <path d="M18 34C13 13 31 4 47 16C63 4 82 13 78 34C75 51 67 57 67 76C67 102 64 123 53 123C44 123 46 88 40 85C34 88 36 123 27 123C16 123 19 102 19 76C19 57 21 50 18 34Z" />
            <path d="M30 38C35 31 41 31 47 38C53 31 60 31 69 38" />
          </svg>
        </button>
        <nav className="top-actions" aria-label="Main navigation">
          <a href="#profile">Profile</a>
          <a className="pdf-link" href="/cv.pdf" target="_blank" rel="noreferrer"><FileText size={14} /> CV</a>
          <details className="contact-menu">
            <summary>Contact <ChevronRight size={14} /></summary>
            <div className="contact-popover">
              <span className="contact-label">Phone</span>
              <a className="contact-value contact-action" href="tel:+201031999567">+20 103 199 9567</a>
              <span className="contact-label">Email</span>
              <a className="contact-value contact-action" href="mailto:mahmoudwaledprince@gmail.com">mahmoudwaledprince@gmail.com</a>
            </div>
          </details>
          <button className="theme-toggle" onClick={() => setDarkMode(!darkMode)} aria-label="Toggle color theme">
            {darkMode ? <Sun size={16} /> : <Moon size={16} />}
          </button>
        </nav>
      </header>

      <section className="hero" id="profile">
        <div className="portrait-panel">
          <div className={`portrait-placeholder ${portraitReady ? 'has-image' : ''}`} aria-label="Mahmoud Waled El Prince portrait">
            {portraitReady && <img src="/mahmoud.webp" alt="Mahmoud Waled El Prince" onError={() => setPortraitReady(false)} />}
            {!portraitReady && <><span>MW</span><small>Add portrait as public/mahmoud.webp</small></>}
          </div>
          <div className="portrait-caption">Pediatric dentistry / 2025</div>
        </div>

        <div className="hero-copy">
          <p className="eyebrow">01 / About the clinician</p>
          <h1>Mahmoud Waled <em>El Prince</em></h1>
          <div className="accent-line" />
          <p className="role">Resident Dentist · Pediatric Dentistry</p>
          <p className="intro">{intro}</p>
          <div className="hero-footer">
            <span className="available"><i /> Open to clinical growth</span>
            <span className="location"><MapPin size={15} /> Assiut, Egypt</span>
          </div>
        </div>
      </section>

      <footer className="contact-footer" id="contact">
        <div className="contact-showcase">
          <p className="eyebrow">05 / Connect</p>
          <div className="showcase-line">
            <h2>Let’s build a healthier smile.</h2>
            <span className="contact-spark" aria-hidden="true">✦</span>
            <ToothMascot />
          </div>
        </div>
        <div className="footer-controls">
          <button aria-label="Previous section"><ArrowLeft size={20} /></button>
          <details className="footer-cases-menu">
            <summary>Cases <ChevronDown size={14} /></summary>
            <div className="footer-cases-popover">
              {caseSections.map((section) => (
                <button
                  key={section}
                  type="button"
                  className="footer-case-option"
                  onClick={section === 'Pulpotomy' ? openPulpotomy : undefined}
                >
                  {section}
                </button>
              ))}
            </div>
          </details>
          <button aria-label="Next section"><ArrowRight size={20} /></button>
        </div>
      </footer>

      {activeCase === 'pulpotomy' && (
        <section className={`pulpotomy-section ${caseReady ? 'is-ready' : ''}`} ref={caseSectionRef}>
          <div className="pulpotomy-intro">
            <span className="pulpotomy-number">01</span>
            <p className="eyebrow">A / Clinical collection</p>
            <h2>Pulpotomy for a badly destructed L.E</h2>
            <svg className="pulpotomy-tooth-line" viewBox="0 0 100 130" aria-hidden="true">
              <path d="M18 34C13 13 31 4 47 16C63 4 82 13 78 34C75 51 67 57 67 76C67 102 64 123 53 123C44 123 46 88 40 85C34 88 36 123 27 123C16 123 19 102 19 76C19 57 21 50 18 34Z" />
            </svg>
          </div>
          <div className="pulpotomy-gallery" onTouchStart={(event) => setCaseTouchStart(event.touches[0].clientX)} onTouchEnd={finishCaseSwipe}>
            {caseReady && caseImageReady && <img src={pulpotomyImages[caseImage]} alt={`Pulpotomy clinical case ${caseImage + 1}`} onError={() => setCaseImageReady(false)} />}
            {caseReady && !caseImageReady && <span>Add images to public/cases/pulpotomy-{caseImage + 1}.jpg</span>}
          </div>
          <div className="pulpotomy-controls">
            <button type="button" aria-label="Previous Pulpotomy image" onClick={() => moveCaseImage(-1)}><ArrowLeft size={20} /></button>
            <span>{String(caseImage + 1).padStart(2, '0')} <b>/</b> {String(pulpotomyImages.length).padStart(2, '0')}</span>
            <button type="button" aria-label="Next Pulpotomy image" onClick={() => moveCaseImage(1)}><ArrowRight size={20} /></button>
          </div>
        </section>
      )}
    </main>
  )
}

createRoot(document.getElementById('root')).render(<App />)
