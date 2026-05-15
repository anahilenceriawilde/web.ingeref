import './Hero.css'

const WHATSAPP = 'https://api.whatsapp.com/send?phone=%2B541130602154'

export default function Hero() {
  return (
    <section className="hero">
      {/* Animated background */}
      <div className="hero__bg">
        <div className="hero__orb hero__orb--1" />
        <div className="hero__orb hero__orb--2" />
        <div className="hero__grid" />
      </div>

      <div className="container hero__inner">
        <div className="hero__badge">
          <span className="hero__badge-dot" />
          +20 años de experiencia
        </div>

        <h1 className="hero__title">
          Especialistas en
          <span className="hero__title-gradient"> climatización</span>
          <br />y calidad de aire
        </h1>

        <p className="hero__sub">
          Soluciones residenciales, comerciales e industriales con tecnología Daikin y Trane.
          Diseñamos, suministramos e instalamos sistemas a medida para cada proyecto.
        </p>

        <div className="hero__actions">
          <a href={WHATSAPP} target="_blank" rel="noreferrer" className="btn btn--accent btn--lg">
            Hablar por WhatsApp
          </a>
          <a href="#nosotros" className="btn btn--outline btn--lg">
            Conocé más
          </a>
        </div>

        {/* Stats */}
        <div className="hero__stats">
          <div className="hero__stat">
            <span className="hero__stat-num">+20</span>
            <span className="hero__stat-label">Años de experiencia</span>
          </div>
          <div className="hero__stat-divider" />
          <div className="hero__stat">
            <span className="hero__stat-num">500+</span>
            <span className="hero__stat-label">Proyectos realizados</span>
          </div>
          <div className="hero__stat-divider" />
          <div className="hero__stat">
            <span className="hero__stat-num">3</span>
            <span className="hero__stat-label">Líneas de solución</span>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="hero__scroll">
        <div className="hero__scroll-line" />
        <span>scroll</span>
      </div>
    </section>
  )
}
