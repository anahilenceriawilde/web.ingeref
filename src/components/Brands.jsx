import './Brands.css'

const brands = [
  {
    name: 'Daikin',
    logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/b/b0/Daikin_logo.svg/320px-Daikin_logo.svg.png',
    desc: 'Líder mundial en climatización con más de 90 años de innovación. Tecnología inverter, refrigerante R-32 ecológico y sistemas VRV de última generación.',
    tags: ['Inverter', 'VRV', 'R-32', 'Sky Air'],
    href: 'https://www.ingeref.com.ar/residenciales',
  },
  {
    name: 'Trane',
    logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/d/da/Trane_Technologies_Logo.svg/320px-Trane_Technologies_Logo.svg.png',
    desc: 'Referente global en sistemas de climatización para aplicaciones industriales y comerciales. Alta eficiencia y confiabilidad para grandes instalaciones.',
    tags: ['Chillers', 'HVAC Industrial', 'BMS', 'Alta eficiencia'],
    href: 'https://ingeref.com.ar/equipos-industriales/',
  },
]

export default function Brands() {
  return (
    <section className="brands">
      <div className="container">
        <div className="section-header">
          <span className="section-tag">Marcas premium</span>
          <h2 className="section-title">Trabajamos con los mejores</h2>
          <p className="section-sub">
            Somos distribuidores e instaladores oficiales de las marcas más reconocidas del mundo en climatización.
          </p>
        </div>

        <div className="brands__grid">
          {brands.map(b => (
            <div key={b.name} className="brands__card">
              <div className="brands__logo-wrap">
                <img src={b.logo} alt={b.name} />
              </div>
              <div className="brands__content">
                <h3 className="brands__name">{b.name}</h3>
                <p className="brands__desc">{b.desc}</p>
                <div className="brands__tags">
                  {b.tags.map(t => (
                    <span key={t} className="brands__tag">{t}</span>
                  ))}
                </div>
                <a href={b.href} target="_blank" rel="noreferrer" className="btn btn--dark">
                  Ver equipos →
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
