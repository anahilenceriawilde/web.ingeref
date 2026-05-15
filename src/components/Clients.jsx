import { useState } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import './Clients.css'

// Client logos using real brand names displayed as styled cards
// Images from the original site (numbered 1-7 + clinica-pasteleros)
const clients = [
  { name: 'Coto', img: 'https://www.ingeref.com.ar/wp-content/uploads/2025/11/1.png' },
  { name: 'Casino', img: 'https://www.ingeref.com.ar/wp-content/uploads/2025/11/2.png' },
  { name: 'Cliente 3', img: 'https://www.ingeref.com.ar/wp-content/uploads/2025/11/3.png' },
  { name: 'Cliente 4', img: 'https://www.ingeref.com.ar/wp-content/uploads/2025/11/4.png' },
  { name: 'Cliente 5', img: 'https://www.ingeref.com.ar/wp-content/uploads/2025/11/5.png' },
  { name: 'Cliente 6', img: 'https://www.ingeref.com.ar/wp-content/uploads/2025/11/6.png' },
  { name: 'Cliente 7', img: 'https://www.ingeref.com.ar/wp-content/uploads/2025/11/7.png' },
  { name: 'Clínica Pasteleros', img: 'https://www.ingeref.com.ar/wp-content/uploads/2025/11/clinica-pasteleros.png' },
]

const VISIBLE = 4

export default function Clients() {
  const [idx, setIdx] = useState(0)

  const prev = () => setIdx(i => (i - 1 + clients.length) % clients.length)
  const next = () => setIdx(i => (i + 1) % clients.length)

  // Get 4 visible items (looping)
  const visible = Array.from({ length: VISIBLE }, (_, k) => clients[(idx + k) % clients.length])

  return (
    <section className="clients" id="clientes">
      <div className="container">
        <div className="section-header">
          <span className="section-tag">Nuestros clientes</span>
          <h2 className="section-title">Empresas que confían en nosotros</h2>
          <p className="section-sub">
            Trabajamos con empresas líderes de distintos sectores, brindando soluciones de climatización de alta exigencia.
          </p>
        </div>

        <div className="clients__carousel">
          <button className="clients__nav clients__nav--prev" onClick={prev} aria-label="Anterior">
            <ChevronLeft size={22} />
          </button>

          <div className="clients__track">
            {visible.map((c, k) => (
              <div key={`${c.name}-${idx}-${k}`} className="clients__card">
                <img
                  src={c.img}
                  alt={c.name}
                  loading="lazy"
                  onError={e => { e.target.style.display = 'none'; e.target.nextSibling.style.display = 'flex'; }}
                />
                <div className="clients__fallback" style={{ display: 'none' }}>
                  {c.name}
                </div>
              </div>
            ))}
          </div>

          <button className="clients__nav clients__nav--next" onClick={next} aria-label="Siguiente">
            <ChevronRight size={22} />
          </button>
        </div>

        {/* Dots */}
        <div className="clients__dots">
          {clients.map((_, i) => (
            <button
              key={i}
              className={`clients__dot ${i === idx ? 'active' : ''}`}
              onClick={() => setIdx(i)}
              aria-label={`Cliente ${i + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
