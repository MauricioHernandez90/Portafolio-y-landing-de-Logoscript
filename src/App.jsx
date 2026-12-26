
import SocialFloat from './components/SocialFloat.jsx'
import ContactForm from './components/ContactForm.jsx'
import './App.css'
import logoFull from './assets/logo-full.png'

const websiteDemos = [
  { category: 'Hotel', name: 'Casa Brisa Azul' },
  { category: 'Veterinaria', name: 'Patitas Felices' },
  { category: 'Restaurante', name: 'Brisamar' },
  { category: 'Clínica dental', name: 'Dientitos Felices' },
]

export default function App(){
  return (
      <div className="site visible">
        <nav className="nav">
          <a href="#inicio" className="nav-logo-link" aria-label="Ir al inicio de Logoscript">
            <img src={logoFull} alt="Logoscript" className="nav-logo" />
          </a>
          <div className="nav-links"><a href="#servicios">Servicios</a><a href="#valores">Valores</a><a href="#contact">Contacto</a></div>
        </nav>

        <section id="inicio" className="hero">
          <div className="bulb-bg" aria-hidden="true" />
          <h1>Ordena tu negocio.<br /><span>Libera tu tiempo.</span></h1>
          <p>Toda gran obra empieza con una palabra. Tomamos lo que tienes en la cabeza y lo convertimos en un sistema que funciona — para tu negocio, tu proyecto creativo o esa idea que no te deja dormir.</p>
          <div className="hero-actions">
            <a href="#contact" className="cta">Hablemos de tu idea</a>
            <svg className="hero-bulb" width="72" height="72" viewBox="0 0 24 24" fill="none" stroke="#f5b800" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
              <path d="M12 2a7 7 0 0 0-4 12.7c.6.5 1 1.2 1 2V18h6v-1.3c0-.8.4-1.5 1-2A7 7 0 0 0 12 2z" />
              <path d="M9 18h6" />
              <path d="M10 22h4" />
              <path d="M10 14c0-1 1-2 2-2s2 1 2 2" />
              <path d="M10.5 14v2.5h3V14" />
              <path d="M12 12v2" />
            </svg>
          </div>
        </section>

        <section id="sitios-web" className="websites">
          <div className="web-glow" aria-hidden="true" />
          <div className="web-layout">
            <div className="web-copy">
              <p className="web-eyebrow">{'</>'} sitios web para negocios locales</p>
              <h2>Sitios web que hacen que tu negocio se vea <span>grande.</span></h2>
              <p className="web-description">¿Tu negocio aún no está en internet o tiene una web que no atrae clientes? Diseñamos el sitio que tu negocio necesita, sea del giro que sea. Imagina cómo se vería tu sitio web y empieza a atraer clientes nuevos.</p>
              <div className="web-actions">
                <a href="/logoscript-demos/index.html" className="cta cta-secondary">Ver demos</a>
                <a href="#contact" className="cta cta-secondary">Pedir cotización</a>
              </div>
              <ul className="web-benefits">
                <li><span aria-hidden="true">✓</span> Diseño a tu medida</li>
                <li><span aria-hidden="true">✓</span> Se ve bien en el celular</li>
                <li><span aria-hidden="true">✓</span> Botón de WhatsApp incluido</li>
              </ul>
            </div>

            <div className="hero-browser">
              <div className="hero-browser-top" aria-hidden="true">
                <div className="hero-browser-dots"><span /><span /><span /></div>
                <div className="hero-browser-address">logoscript / demos</div>
              </div>
              <div className="hero-preview">
                <p className="hero-preview-label">Proyectos demo</p>
                <h3>Sitios web para negocios</h3>
                <ul className="hero-preview-grid">
                  {websiteDemos.map(({ category, name }) => (
                    <li key={name} className="hero-preview-card">
                      <span className="hero-preview-card-dots" aria-hidden="true"><span /><span /><span /></span>
                      <span className="hero-preview-category">{category}</span>
                      <strong>{name}</strong>
                      <span className="hero-preview-accent" aria-hidden="true" />
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        <section id="demos" className="demos">
          <div className="demos-header">
            <p className="eyebrow">Explora nuestro trabajo</p>
            <h2>Soluciones para <span>cada negocio.</span></h2>
            <p>Explora ejemplos interactivos para distintos tipos de negocio. Los nombres y datos son ficticios; cada demo muestra cómo podría adaptarse una web a tus necesidades.</p>
          </div>
          <div className="demos-grid">
            <article className="demo-card">
              <span className="demo-number">HOTEL</span>
              <h3>Casa Brisa Azul</h3>
              <p>Resort frente al mar, experiencias y consulta de disponibilidad.</p>
            </article>
            <article className="demo-card">
              <span className="demo-number">VETERINARIA</span>
              <h3>Patitas Felices</h3>
              <p>Consultas, vacunas y citas para mascotas.</p>
            </article>
            <article className="demo-card">
              <span className="demo-number">RESTAURANTE</span>
              <h3>Brisamar</h3>
              <p>Menú digital, especialidades y reservaciones.</p>
            </article>
            <article className="demo-card">
              <span className="demo-number">CLÍNICA DENTAL</span>
              <h3>Dientitos Felices</h3>
              <p>Odontología infantil, tratamientos y agenda de visitas.</p>
            </article>
          </div>
          <a href="/logoscript-demos/index.html" className="cta cta-secondary demos-link">Explorar demos interactivos</a>
        </section>

        <section className="manifesto">
          <p className="eyebrow">Nuestra forma de trabajar</p>
          <h2>Toda gran obra empieza<br/>con una <span>palabra.</span></h2>
        </section>

        <section id="servicios" className="servicios">
          <div className="services-header">
            <p className="eyebrow">Qué hacemos</p>
            <h2>Soluciones para <span>cada etapa.</span></h2>
          </div>
          <div className="services-grid">
            <article className="service-card">
              <span className="service-tag">Negocios</span>
              <h3>Para tu negocio</h3>
              <p>Procesos claros, herramientas a la medida y sistemas que trabajan por ti. Deja de apagar fuegos y vuelve a dirigir tu empresa.</p>
            </article>
            <article className="service-card">
              <span className="service-tag">Creadores</span>
              <h3>Para creadores</h3>
              <p>Damos vida a proyectos de artistas, cantantes e influencers. Tu visión, ejecutada con precisión técnica.</p>
            </article>
            <article className="service-card">
              <span className="service-tag">Apps</span>
              <h3>Para problemas reales</h3>
              <p>Desarrollamos aplicaciones que resuelven necesidades concretas de las personas. Tecnología con propósito.</p>
            </article>
          </div>
        </section>

        <section className="vision">
          <h2>Hacia dónde <span>vamos</span></h2>
          <p>
            Queremos ser una empresa que construye con propósito.
            Que cada proyecto cuide lo que importa: la familia, la integridad
            y el tiempo de quien emprende. Nuestra meta es la libertad del emprendedor:
            que su negocio funcione con orden y que su vida no dependa de él.
          </p>
        </section>

        <section id="valores" className="valores">
          <div className="valores-header">
            <p className="eyebrow">Lo que nos mueve</p>
            <h2>Cuatro principios, <span>una forma de trabajar.</span></h2>
          </div>
          <div className="valores-grid">
            <div className="valor">
              <span className="valor-num">01</span>
              <h3>Familia primero.</h3>
              <p>Cada decisión que tomamos cuida a las personas que confían en nosotros.</p>
            </div>
            <div className="valor">
              <span className="valor-num">02</span>
              <h3>Orden que libera.</h3>
              <p>Un negocio ordenado es un negocio que no depende de ti para funcionar.</p>
            </div>
            <div className="valor">
              <span className="valor-num">03</span>
              <h3>Soluciones a la medida, no plantillas.</h3>
              <p>Cada proyecto se diseña desde cero para resolver lo que realmente necesitas.</p>
            </div>
            <div className="valor">
              <span className="valor-num">04</span>
              <h3>Palabra cumplida.</h3>
              <p>Lo que se dice, se ejecuta. Sin excusas, sin letras chiquitas.</p>
            </div>
          </div>
        </section>

        <footer id="contact" className="footer">
          <div>
            <h3>¿Hablamos?</h3>
            <p>Lagos de Moreno, Jalisco, MX</p>
            <p>hola@logoscript.dev</p>
          </div>
          <ContactForm />
        </footer>
        <SocialFloat />
      </div>
  )
}
