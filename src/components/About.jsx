import './About.css'

const values = [
  { icon: '⚡', title: 'Eficiencia energética', desc: 'Priorizamos tecnologías de bajo consumo que reducen los costos operativos a largo plazo.' },
  { icon: '🛠️', title: 'Servicio integral', desc: 'Diseño, ingeniería, suministro, instalación y mantenimiento en un solo proveedor.' },
  { icon: '🏆', title: 'Calidad certificada', desc: 'Trabajamos exclusivamente con marcas líderes mundiales y componentes de primera línea.' },
  { icon: '🤝', title: 'Compromiso total', desc: 'Acompañamos cada proyecto desde la consulta inicial hasta el soporte post-venta.' },
]

export default function About() {
  return (
    <section className="about" id="nosotros">
      <div className="container about__inner">

        {/* Left: text */}
        <div className="about__text">
          <span className="section-tag">Quiénes somos</span>
          <h2 className="section-title" style={{ textAlign: 'left', marginBottom: '1.25rem' }}>
            Más de 20 años resolviendo climatización a medida
          </h2>
          <p className="about__desc">
            Somos una empresa argentina especializada en termomecánica con presencia en todo el país.
            Nuestro equipo de ingenieros y técnicos diseña soluciones personalizadas para cada tipo
            de proyecto, garantizando el mejor rendimiento y confort.
          </p>
          <p className="about__desc">
            Desde pequeñas viviendas hasta grandes complejos industriales, aplicamos la misma
            rigurosidad técnica y el mismo nivel de compromiso con cada cliente.
          </p>

          <a
            href="https://api.whatsapp.com/send?phone=%2B541130602154"
            target="_blank"
            rel="noreferrer"
            className="btn btn--accent btn--lg about__cta"
          >
            Consultanos sin cargo
          </a>
        </div>

        {/* Right: values grid */}
        <div className="about__values">
          {values.map(v => (
            <div key={v.title} className="about__value">
              <div className="about__value-icon">{v.icon}</div>
              <div>
                <h4 className="about__value-title">{v.title}</h4>
                <p className="about__value-desc">{v.desc}</p>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  )
}
