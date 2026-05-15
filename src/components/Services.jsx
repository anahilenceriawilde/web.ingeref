import './Services.css'

const services = [
  {
    id: 'residencial',
    icon: '🏠',
    title: 'Soluciones Residenciales',
    desc: 'Aires acondicionados para hogares y pequeños negocios. Unidades de pared, cassette y conductos con la mejor eficiencia energética.',
    items: ['Split y Multi Split', 'Unidades de cassette', 'Sistemas de conducto', 'Control remoto inteligente'],
    href: 'https://www.ingeref.com.ar/residenciales',
  },
  {
    id: 'comercial',
    icon: '🏢',
    title: 'Soluciones Comerciales',
    desc: 'Sistemas para oficinas, negocios y centros comerciales. Split, VRV y unidades de alta capacidad para espacios exigentes.',
    items: ['Sistemas VRV', 'Multi Split', 'Unidades centrales', 'BMS integrado'],
    href: 'https://ingeref.com.ar/equipos-comerciales/',
    featured: true,
  },
  {
    id: 'industrial',
    icon: '🏭',
    title: 'Soluciones Industriales',
    desc: 'Chillers y sistemas VRV para grandes edificios, hospitales, centros comerciales y plantas industriales. Máxima capacidad y eficiencia.',
    items: ['Chillers industriales', 'Sistemas VRV de alta capacidad', 'Plantas de tratamiento de aire', 'Monitorización remota'],
    href: 'https://ingeref.com.ar/equipos-industriales/',
  },
]

export default function Services() {
  return (
    <section className="services" id="residencial">
      <div className="container">
        <div className="section-header">
          <span className="section-tag">Nuestras soluciones</span>
          <h2 className="section-title">Climatización para cada escala</h2>
          <p className="section-sub">
            Desde una vivienda hasta una planta industrial, tenemos la solución ideal para tu proyecto.
          </p>
        </div>

        <div className="services__grid">
          {services.map(s => (
            <div key={s.id} id={s.id} className={`service-card ${s.featured ? 'service-card--featured' : ''}`}>
              <div className="service-card__icon">{s.icon}</div>
              {s.featured && <span className="service-card__badge">Más solicitado</span>}
              <h3 className="service-card__title">{s.title}</h3>
              <p className="service-card__desc">{s.desc}</p>
              <ul className="service-card__list">
                {s.items.map(item => (
                  <li key={item}>
                    <span className="service-card__check">✓</span>
                    {item}
                  </li>
                ))}
              </ul>
              <a href={s.href} target="_blank" rel="noreferrer" className={`btn ${s.featured ? 'btn--accent' : 'btn--dark'} service-card__btn`}>
                Conocé más →
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
