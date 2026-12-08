import React from 'react'
import { createRoot } from 'react-dom/client'
import { useState } from 'react'
import { ArrowLeft, ArrowRight, MapPin, Moon, Sun, ChevronRight, FileText } from 'lucide-react'
import './styles.css'

const intro = `Dentist | BDS Graduate from the Faculty of Dentistry, Assiut University | Class of 2025. A dedicated dentist with a strong passion for Pediatric Dentistry, currently working as a Resident Dentist in the Department of Pediatric Dentistry at Assiut University Hospital of Oral and Dental Medicine. Committed to advancing clinical skills, providing compassionate patient-centered care, and developing expertise in pediatric dental treatment through continuous learning and hands-on clinical experience.`

function App() {
  const [darkMode, setDarkMode] = useState(false)
  const [portraitReady, setPortraitReady] = useState(true)
  const [avatarReady, setAvatarReady] = useState(true)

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
            <svg className="tooth-mascot" viewBox="0 0 150 150" role="img" aria-label="A cute tooth brushing">
              <path className="mascot-tooth" d="M42 42C33 17 54 7 75 23C96 7 117 17 108 42C102 59 94 66 95 87C96 116 89 137 77 136C65 135 68 100 75 95C63 100 65 135 53 136C40 137 35 113 39 87C42 67 48 59 42 42Z" />
              <circle className="mascot-eye" cx="62" cy="56" r="4" />
              <path className="mascot-wink" d="M84 57C91 52 97 53 101 58" />
              <path className="mascot-smile" d="M64 72C72 79 82 79 89 71" />
              <path className="mascot-brush" d="M100 88L126 61" />
              <path className="mascot-bristles" d="M122 57L132 63M119 61L129 68M116 65L125 72" />
            </svg>
          </div>
        </div>
        <div className="footer-controls">
          <button aria-label="Previous section"><ArrowLeft size={20} /></button>
            <span>01 <b>/</b> 02</span>
          <button aria-label="Next section"><ArrowRight size={20} /></button>
        </div>
      </footer>
    </main>
  )
}

createRoot(document.getElementById('root')).render(<App />)
