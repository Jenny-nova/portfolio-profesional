import { useState } from 'react'
import './App.css'

const content = {
  es: {
    nav: ['Perfil', 'Proyectos', 'Experiencia', 'Contacto'],
    status: 'Abierta a oportunidades remotas',

    label: 'NEGOCIO · OPERACIONES · TECNOLOGÍA',

    title: (
      <>
        Entiendo los procesos.
        <br />
        <em>Analizo los problemas.</em>
        <br />
        Construyo soluciones.
      </>
    ),

    intro:
      'Combino experiencia en administración y operaciones industriales con formación en desarrollo web. Analizo necesidades reales y trabajo para convertirlas en soluciones digitales útiles, claras y eficientes.',

    projects: 'Ver proyectos',
    contact: 'Hablemos',

    work: '01 / PROYECTOS SELECCIONADOS',

    workTitle: (
      <>
        Proyectos con contexto.
        <br />
        <em>Soluciones con propósito.</em>
      </>
    ),

    clinic: 'Clínica Dental Muskiz',

    clinicText:
      'Proyecto personal desarrollado a partir de un estudio del entorno local y de la oportunidad de dar visibilidad online a una clínica dental sin página web propia. La solución presenta la clínica, sus tratamientos y sus datos de contacto mediante una web responsive. No incluye gestión de citas online.',

    visit: 'Visitar web',
    source: 'Ver código',

    planned: 'PRÓXIMOS CASOS · EN PLANIFICACIÓN',

    invoice: 'Validación de facturas',

    invoiceText:
      'Concepto de aplicación para revisar registros, detectar inconsistencias y organizar flujos de validación documental.',

    ops: 'Panel de operaciones industriales',

    opsText:
      'Concepto de dashboard para registrar incidencias, consultar equipos y visualizar indicadores operativos.',

    logistics: 'Inventario y logística',

    logisticsText:
      'Concepto de herramienta para controlar existencias, movimientos y seguimiento de pedidos.',

    about: '02 / MI DIFERENCIAL',

    aboutTitle: (
      <>
        La tecnología se aprende.
        <br />
        <em>El criterio también se construye.</em>
      </>
    ),

    aboutText:
      'Mi recorrido combina administración, logística y operaciones en un entorno industrial exigente. He aprendido a trabajar con procedimientos, analizar información, detectar incidencias y colaborar con equipos. Ahora sumo formación en desarrollo web para conectar procesos y tecnología.',

    strengths: [
      'Análisis y organización de información',
      'Resolución y comunicación de incidencias',
      'Comprensión de procesos empresariales',
      'Trabajo en equipo y cultura de seguridad'
    ],

    exp: '03 / EXPERIENCIA Y FORMACIÓN',

    expTitle: 'Una base construida en distintos entornos.',

    exp1: 'Operadora de planta química',

    exp1text:
      'Seguimiento del funcionamiento de planta, preparación segura de equipos, permisos de trabajo, participación en paradas generales y propuestas de mejora. Trabajo a turnos y coordinación continua.',

    exp2: 'Back office de facturación',

    exp2text:
      'Revisión de grandes volúmenes de facturas en Excel, detección y corrección de errores y preparación de comunicaciones de resolución para clientes.',

    exp3: 'Administración y logística',

    exp3text:
      'Gestión administrativa, pedidos, facturación y coordinación de transportes para asegurar la llegada de materiales a ferias.',

    education: 'Formación',

    educationText:
      'Administración y Dirección de Empresas · Formación Full Stack · Automatización y robótica industrial.',

    skills: '04 / HERRAMIENTAS',

    skillsTitle: 'Tecnología y conocimiento de negocio.',

    skillsText:
      'Tecnologías y herramientas con las que he trabajado o me he formado. El nivel concreto se detallará con honestidad en cada proyecto.',

    contactTitle: (
      <>
        ¿Hablamos de lo que
        <br />
        <em>podemos construir?</em>
      </>
    ),

    contactText:
      'Abierta a oportunidades remotas desde España en desarrollo junior, administración, back office, operaciones y puestos híbridos donde negocio y tecnología se encuentren.',

    email: 'Escríbeme',

    footer: 'Portfolio profesional · React + Vite',

    location: 'España · Remoto'
  },

  en: {
    nav: ['Profile', 'Projects', 'Experience', 'Contact'],

    status: 'Open to remote opportunities',

    label: 'BUSINESS · OPERATIONS · TECHNOLOGY',

    title: (
      <>
        I understand processes.
        <br />
        <em>I analyse problems.</em>
        <br />
        I build solutions.
      </>
    ),

    intro:
      'I combine experience in administration and industrial operations with web development training. I analyse real needs and work to turn them into useful, clear and effective digital solutions.',

    projects: 'Explore projects',
    contact: 'Get in touch',

    work: '01 / SELECTED PROJECTS',

    workTitle: (
      <>
        Projects with context.
        <br />
        <em>Solutions with purpose.</em>
      </>
    ),

    clinic: 'Clínica Dental Muskiz',

    clinicText:
      'Personal project based on research into the local market and the opportunity to give an independent dental clinic an online presence. The responsive website introduces the clinic, its treatments and contact details. Online appointment booking is not included.',

    visit: 'Visit website',
    source: 'View source',

    planned: 'UPCOMING CASE STUDIES · PLANNED',

    invoice: 'Invoice validation',

    invoiceText:
      'Application concept for reviewing records, identifying inconsistencies and organising document validation workflows.',

    ops: 'Industrial operations dashboard',

    opsText:
      'Dashboard concept to log incidents, check equipment and visualise operational indicators.',

    logistics: 'Inventory & logistics',

    logisticsText:
      'Tool concept for tracking stock, movements and order fulfilment.',

    about: '02 / MY DIFFERENCE',

    aboutTitle: (
      <>
        Technology can be learned.
        <br />
        <em>Good judgement is built too.</em>
      </>
    ),

    aboutText:
      'My background combines administration, logistics and operations in a demanding industrial environment. I learned to follow procedures, analyse information, identify issues and collaborate with teams. I am now adding web development training to connect processes and technology.',

    strengths: [
      'Information analysis and organisation',
      'Issue resolution and communication',
      'Understanding business processes',
      'Teamwork and safety culture'
    ],

    exp: '03 / EXPERIENCE & EDUCATION',

    expTitle: 'A foundation built across different environments.',

    exp1: 'Chemical plant operator',

    exp1text:
      'Plant monitoring, safe equipment preparation, work permits, major shutdowns and improvement proposals. Shift work and continuous team coordination.',

    exp2: 'Billing back office',

    exp2text:
      'Reviewing large batches of invoices in Excel, identifying and correcting errors, and preparing customer communications.',

    exp3: 'Administration & logistics',

    exp3text:
      'Administrative support, orders, invoicing and transport coordination for trade fairs.',

    education: 'Education',

    educationText:
      'Business Administration and Management · Full Stack training · Industrial automation and robotics.',

    skills: '04 / TOOLKIT',

    skillsTitle: 'Technology meets business knowledge.',

    skillsText:
      'Technologies and tools I have worked with or studied. Proficiency will be described accurately in each project.',

    contactTitle: (
      <>
        Shall we talk about what
        <br />
        <em>we could build?</em>
      </>
    ),

    contactText:
      'Open to remote opportunities from Spain in junior development, administration, back office, operations and hybrid roles where business and technology meet.',

    email: 'Email me',

    footer: 'Professional portfolio · React + Vite',

    location: 'Spain · Remote'
  }
}

const groups = [
  [
    'FRONTEND',
    'HTML5',
    'CSS3',
    'JavaScript',
    'React',
    'Responsive design'
  ],
  [
    'DATA & BACKEND',
    'Python',
    'Flask',
    'Node.js',
    'PostgreSQL',
    'MongoDB'
  ],
  [
    'BUSINESS TOOLS',
    'Excel',
    'SAP',
    'Sage Murano',
    'CRM'
  ],
  [
    'WORKFLOW',
    'Git',
    'GitHub',
    'Vite',
    'Vercel'
  ]
]

const experienceTags = [
  'INDUSTRIA',
  'BACK OFFICE',
  'ADMINISTRACIÓN',
  'FORMACIÓN'
]

const projectTags = [
  '02 / BUSINESS APPLICATION',
  '03 / INDUSTRIAL TECHNOLOGY',
  '04 / OPERATIONS'
]

function Header({ t, lang, setLang }) {
  return (
    <header className="topbar">

      <a
        className="logo"
        href="#top"
        aria-label="Jenifer Fernandez Ares"
      >
        Jenifer Fernandez Ares<span>—</span>
      </a>

      <nav aria-label="Navegación principal">
        {t.nav.map((item, index) => (
          <a
            key={item}
            href={['#about', '#work', '#experience', '#contact'][index]}
          >
            {item}
          </a>
        ))}
      </nav>

      <div className="right">

        <small>● {t.status}</small>

        <button
          type="button"
          onClick={() => setLang(lang === 'es' ? 'en' : 'es')}
          aria-label={lang === 'es' ? 'Switch to English' : 'Cambiar a español'}
        >
          {lang === 'es' ? 'EN' : 'ES'}
        </button>

      </div>
    </header>
  )
}

function Hero({ t }) {
  return (
    <section className="hero wrap">

      <div>

        <p className="eyebrow">
          ✳ {t.label}
        </p>

        <h1>
          {t.title}
        </h1>

        <p className="intro">
          {t.intro}
        </p>

        <div className="actions">

          <a className="btn" href="#work">
            {t.projects} ↗
          </a>

          <a className="under" href="#contact">
            {t.contact} ↗
          </a>

        </div>

        <p className="meta">
          {t.location.toUpperCase()}
          <span>01 — 04</span>
        </p>

      </div>

      <div className="portrait">

        <div className="portrait-inner">

          <img
            src="/jennifer-profile.webp"
            alt="Retrato profesional de Jenifer Fernandez Ares"
          />

        </div>

        <span className="seal">
          BUSINESS
          <br />
          ×
          <br />
          TECH
        </span>

      </div>

    </section>
  )
}

function Projects({ t, lang }) {
  const plannedProjects = [
    [t.invoice, t.invoiceText],
    [t.ops, t.opsText],
    [t.logistics, t.logisticsText]
  ]

  return (
    <section className="wrap section" id="work">

      <p className="eyebrow">
        {t.work}
      </p>

      <h2>
        {t.workTitle}
      </h2>

      <p className="muted">
        No desarrollo por desarrollar. Cada proyecto parte de una necesidad o una oportunidad de mejora.
      </p>

      <article className="feature">

        <div className="clinic-art clinic-preview">
          <img
            src="/clinica-dental-muskiz.webp"
            alt="Captura de la página web de Clínica Dental Muskiz, proyecto personal desarrollado por Jenifer Fernandez Ares"
            loading="lazy"
            decoding="async"
          />
        </div>

        <div>

          <p className="eyebrow">
            01 / PROYECTO PERSONAL · ESTUDIO DE MERCADO · REACT
          </p>

          <h3>
            {t.clinic}
          </h3>

          <p className="muted">
            {t.clinicText}
          </p>

          <div className="links">

            <a
              href="https://clinica-dental-muskiz.vercel.app/"
              target="_blank"
              rel="noreferrer"
            >
              {t.visit} ↗
            </a>

            <a
              href="https://github.com/Jenny-nova/clinica-dental-muskiz"
              target="_blank"
              rel="noreferrer"
            >
              {t.source} ↗
            </a>

            <a href="#clinic-case-study">
              {lang === 'es' ? 'Caso de estudio' : 'Case study'} ↘
            </a>

          </div>

        </div>

      </article>

      <section className="case-study" id="clinic-case-study">
        <div className="case-study-heading">
          <p className="eyebrow">{lang === 'es' ? 'CASO DE ESTUDIO · 01' : 'CASE STUDY · 01'}</p>
          <h3>{lang === 'es' ? 'De una oportunidad local a una presencia digital.' : 'From a local opportunity to a digital presence.'}</h3>
          <p className="muted">
            {lang === 'es'
              ? 'Proyecto personal. Investigación del entorno, definición del alcance y desarrollo de una web informativa para una clínica dental local.'
              : 'Personal project. Local market research, scope definition and development of an informational website for a local dental clinic.'}
          </p>
        </div>

        <div className="case-study-grid">
          <article>
            <span>01</span>
            <h4>{lang === 'es' ? 'Contexto y oportunidad' : 'Context and opportunity'}</h4>
            <p>{lang === 'es'
              ? 'A partir de un estudio del entorno local, identifiqué la oportunidad de crear una web propia para una clínica que no contaba con presencia web. El objetivo era facilitar que las personas encontraran información fiable sobre el centro.'
              : 'Through a review of the local environment, I identified an opportunity to create a website for a clinic without its own web presence. The goal was to help people find clear information about the practice.'}</p>
          </article>
          <article>
            <span>02</span>
            <h4>{lang === 'es' ? 'Necesidad y alcance' : 'Need and scope'}</h4>
            <p>{lang === 'es'
              ? 'La solución debía presentar la clínica, sus tratamientos, sus instalaciones y sus datos de contacto. Se priorizó una web informativa y responsive, sin incorporar reservas ni gestión de citas online, porque no formaban parte de la necesidad definida.'
              : 'The solution needed to present the clinic, its treatments, facilities and contact details. I prioritised an informational, responsive website. Online booking and appointment management were deliberately left out of scope.'}</p>
          </article>
          <article>
            <span>03</span>
            <h4>{lang === 'es' ? 'Diseño y desarrollo' : 'Design and development'}</h4>
            <p>{lang === 'es'
              ? 'Diseñé una identidad visual cálida y una estructura de navegación sencilla. Desarrollé la interfaz con React, JavaScript, HTML y CSS, utilizando Vite para el entorno de desarrollo.'
              : 'I created a warm visual direction and a straightforward navigation structure. I built the interface with React, JavaScript, HTML and CSS, using Vite as the development environment.'}</p>
          </article>
          <article>
            <span>04</span>
            <h4>{lang === 'es' ? 'Publicación y resultado' : 'Deployment and outcome'}</h4>
            <p>{lang === 'es'
              ? 'Versioné el código con Git y GitHub y publiqué la web mediante Vercel. El resultado es una página accesible desde ordenador y móvil que reúne la información esencial de la clínica.'
              : 'I managed the code with Git and GitHub and deployed the website with Vercel. The result is a website accessible on desktop and mobile, bringing the clinic’s essential information together.'}</p>
          </article>
        </div>

        <div className="case-study-footer">
          <p><strong>{lang === 'es' ? 'Aprendizaje clave' : 'Key learning'}</strong><br />
            {lang === 'es'
              ? 'Definir bien el problema permite construir una solución proporcionada: no se trata de añadir funcionalidades, sino de responder a una necesidad real.'
              : 'A well-defined problem leads to a proportionate solution: the goal is not to add features, but to address a real need.'}</p>
          <a href="https://clinica-dental-muskiz.vercel.app/" target="_blank" rel="noreferrer">
            {lang === 'es' ? 'Explorar proyecto publicado' : 'Explore live project'} ↗
          </a>
        </div>
      </section>

      <p className="eyebrow planned">
        {t.planned}
      </p>

      <div className="cards">

        {plannedProjects.map(([title, description], index) => (

          <article className="card" key={title}>

            <span>
              {projectTags[index]}
            </span>

            <div className="abstract">
              ✳
            </div>

            <h3>
              {title}
            </h3>

            <p className="muted">
              {description}
            </p>

            <small>
              CONCEPTO · NO IMPLEMENTADO
            </small>

          </article>

        ))}

      </div>

    </section>
  )
}

function About({ t }) {
  return (
    <section className="band" id="about">

      <div className="wrap about">

        <div>

          <p className="eyebrow">
            {t.about}
          </p>

          <h2>
            {t.aboutTitle}
          </h2>

        </div>

        <div>

          <p>
            {t.aboutText}
          </p>

          <ul>
            {t.strengths.map(item => (
              <li key={item}>
                ↗ &nbsp;{item}
              </li>
            ))}
          </ul>

        </div>

      </div>

    </section>
  )
}

function Experience({ t }) {
  const items = [
    [t.exp1, t.exp1text],
    [t.exp2, t.exp2text],
    [t.exp3, t.exp3text],
    [t.education, t.educationText]
  ]

  return (
    <section className="wrap section" id="experience">

      <p className="eyebrow">
        {t.exp}
      </p>

      <h2>
        {t.expTitle}
      </h2>

      <div className="timeline">

        {items.map(([title, description], index) => (

          <article key={title}>

            <small>
              {experienceTags[index]}
            </small>

            <div>

              <h3>
                {title}
              </h3>

              <p className="muted">
                {description}
              </p>

            </div>

          </article>

        ))}

      </div>

    </section>
  )
}

function Skills({ t }) {
  return (
    <section className="dark">

      <div className="wrap section">

        <p className="eyebrow">
          {t.skills}
        </p>

        <h2>
          {t.skillsTitle}
        </h2>

        <p className="muted">
          {t.skillsText}
        </p>

        <div className="skillgrid">

          {groups.map(([name, ...items]) => (

            <div key={name}>

              <small>
                {name}
              </small>

              <p>
                {items.join(' · ')}
              </p>

            </div>

          ))}

        </div>

      </div>

    </section>
  )
}

function Contact({ t }) {
  return (
    <section className="wrap contact section" id="contact">

      <p className="eyebrow">
        05 / CONTACTO
      </p>

      <h2>
        {t.contactTitle}
      </h2>

      <p className="muted">
        {t.contactText}
      </p>

      <a
        className="btn"
        href="mailto:jeniferfernandezares@gmail.com"
      >
        {t.email} ↗
      </a>

      <p className="meta">
        {t.location}
        <span>ES / EN</span>
      </p>

    </section>
  )
}

function Footer({ t }) {
  return (
    <footer className="footer wrap">

      <a
        className="logo"
        href="#top"
        aria-label="Jenifer Fernandez Ares"
      >
        Jenifer Fernandez Ares<span>—</span>
      </a>

      <small>
        {t.footer}
      </small>

      <small>
        © {new Date().getFullYear()}
      </small>

    </footer>
  )
}

export default function App() {

  const [lang, setLang] = useState('es')

  const t = content[lang]

  return (

    <div>

      <Header
        t={t}
        lang={lang}
        setLang={setLang}
      />

      <main id="top">

        <Hero t={t} />

        <Projects t={t} lang={lang} />

        <About t={t} />

        <Experience t={t} />

        <Skills t={t} />

        <Contact t={t} />

      </main>

      <Footer t={t} />

    </div>

  )
}

