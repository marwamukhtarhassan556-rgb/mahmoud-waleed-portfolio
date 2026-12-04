import React from 'react'
import { createRoot } from 'react-dom/client'
import { useState } from 'react'
import { ArrowLeft, ArrowRight, Mail, Phone, MapPin, Moon, Sun } from 'lucide-react'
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
            {avatarReady && <img src="/mahmoud-avatar.webp" alt="Mahmoud Waleed El Prince" onError={() => setAvatarReady(false)} />}
            {!avatarReady && <span>MW</span>}
          </span>
          <span>Mahmoud Waleed El Prince</span>
        </button>
        <nav className="top-actions" aria-label="Main navigation">
          <a href="#profile">Profile</a>
          <a href="/cv.pdf" target="_blank" rel="noreferrer">CV PDF</a>
          <a href="#contact">Contact</a>
          <button className="theme-toggle" onClick={() => setDarkMode(!darkMode)} aria-label="Toggle color theme">
            {darkMode ? <Sun size={16} /> : <Moon size={16} />}
          </button>
        </nav>
      </header>

      <section className="hero" id="profile">
        <div className="portrait-panel">
          <div className={`portrait-placeholder ${portraitReady ? 'has-image' : ''}`} aria-label="Mahmoud Waleed El Prince portrait">
            {portraitReady && <img src="/mahmoud.webp" alt="Mahmoud Waleed El Prince" onError={() => setPortraitReady(false)} />}
            {!portraitReady && <><span>MW</span><small>Add portrait as public/mahmoud.webp</small></>}
          </div>
          <div className="portrait-caption">Pediatric dentistry / 2025</div>
        </div>

        <div className="hero-copy">
          <p className="eyebrow">01 / About the clinician</p>
          <h1>Mahmoud Waleed <em>El Prince</em></h1>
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
        <div>
          <p className="eyebrow">05 / Connect</p>
          <h2>Let’s build a healthier smile.</h2>
        </div>
        <div className="contact-links">
          <a href="mailto:"><Mail size={17} /> Email coming soon</a>
          <a href="tel:"><Phone size={17} /> Phone coming soon</a>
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
