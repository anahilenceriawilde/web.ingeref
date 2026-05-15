import './CTA.css'

const WHATSAPP = 'https://api.whatsapp.com/send?phone=%2B541130602154'

export default function CTA() {
  return (
    <section className="cta">
      <div className="cta__bg">
        <div className="cta__orb cta__orb--1" />
        <div className="cta__orb cta__orb--2" />
      </div>
      <div className="container cta__inner">
        <div className="cta__content">
          <span className="cta__eyebrow">¿Tenés un proyecto?</span>
          <h2 className="cta__title">
            Diseñamos la solución ideal<br />para tu espacio
          </h2>
          <p className="cta__sub">
            Contanos qué necesitás y te asesoramos sin cargo. Respondemos en menos de 24 hs.
          </p>
          <div className="cta__actions">
            <a href={WHATSAPP} target="_blank" rel="noreferrer" className="btn btn--accent btn--lg">
              Pedí tu presupuesto gratis
            </a>
            <a href="tel:+541130602154" className="btn btn--outline btn--lg">
              ☎ Llamanos
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
