import { useState, useEffect } from 'react'
import { Menu, X } from 'lucide-react'
import './Navbar.css'

const WHATSAPP = 'https://api.whatsapp.com/send?phone=%2B541130602154'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const links = [
    { label: 'Residenciales', href: '#residencial' },
    { label: 'Comercial', href: '#comercial' },
    { label: 'Industrial', href: '#industrial' },
    { label: 'Nosotros', href: '#nosotros' },
    { label: 'Clientes', href: '#clientes' },
  ]

  return (
    <header className={`navbar ${scrolled ? 'scrolled' : ''}`}>
      <div className="container navbar__inner">
        {/* Logo */}
        <a href="#" className="navbar__logo">
          <img
            src="https://www.ingeref.com.ar/wp-content/uploads/2023/06/ingeref2.svg"
            alt="Ingeref"
            height="40"
          />
        </a>

        {/* Desktop nav */}
        <nav className="navbar__links">
          {links.map(l => (
            <a key={l.label} href={l.href} className="navbar__link">
              {l.label}
            </a>
          ))}
        </nav>

        {/* CTA */}
        <a href={WHATSAPP} target="_blank" rel="noreferrer" className="btn btn--accent navbar__cta">
          Hablemos
        </a>

        {/* Mobile toggle */}
        <button className="navbar__toggle" onClick={() => setOpen(!open)} aria-label="Menú">
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile menu */}
      <div className={`navbar__mobile ${open ? 'open' : ''}`}>
        {links.map(l => (
          <a key={l.label} href={l.href} className="navbar__mobile-link" onClick={() => setOpen(false)}>
            {l.label}
          </a>
        ))}
        <a href={WHATSAPP} target="_blank" rel="noreferrer" className="btn btn--accent" onClick={() => setOpen(false)}>
          Hablemos por WhatsApp
        </a>
      </div>
    </header>
  )
}
