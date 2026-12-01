import { Link } from 'react-router-dom';
import './clubSections.css';

export function ClubBenefits() {
  return <>
    <section className="content-preview club-benefits" aria-labelledby="club-benefits-title">
      <h2 className="section-kicker" id="club-benefits-title">Lo que te llevas</h2>
      <div className="club-benefits-grid">
        <article className="club-network-benefit" id="red-del-club">
          <p className="section-kicker">Red del club</p>
          <h3>Networking y referencias</h3>
          <p>Entre nosotros nos referimos para trabajos y prácticas. Salir del club no es salir de la red: es entrar a ella.</p>
        </article>
        <article>
          <p className="section-kicker">Portafolio</p>
          <h3>Proyectos reales que mostrar</h3>
          <p>Hardware, apps y web funcionando, no ejercicios de curso. Todo queda en el GitHub del club.</p>
        </article>
        <article>
          <p className="section-kicker">Aprendizaje</p>
          <h3>Talleres entre miembros</h3>
          <p>Modelado 3D, full stack, Flutter, Arduino: quien sabe, enseña; quien no, aprende haciendo.</p>
        </article>
      </div>
    </section>
    <section className="club-panel club-network" aria-labelledby="club-network-title">
      <div>
        <h2 className="section-kicker" id="club-network-title">Por qué la gente se queda</h2>
        <p>Entre nosotros nos referimos para prácticas y trabajos. Titularte no te saca de la red: te deja dentro como veterano.</p>
      </div>
      <div>
        <ul>
          <li>Referencias entre miembros para vacantes</li>
          <li>Contactos para prácticas y ayudantías</li>
          <li>Veteranos titulados que siguen aportando</li>
        </ul>
      </div>
    </section>
  </>;
}

export function ClubApplication() {
  return (
    <section className="club-panel club-application" aria-labelledby="club-application-title">
      <div>
        <p className="section-kicker">Convocatoria cerrada</p>
        <h2 id="club-application-title">Únete al club</h2>
        <p>No necesitas experiencia previa ni estudiar informática. Solo ganas de construir cosas y aportar al equipo. El formulario toma entre 5 y 7 minutos.</p>
        <Link className="home-action home-action-primary" to="/apply">Ir al formulario</Link>
      </div>
      <div className="club-process">
        <h3>Cómo es el proceso</h3>
        <ol>
          <li><span className="club-step-number" aria-hidden="true">1</span><div><strong>Completas el formulario</strong><p>5–7 minutos, sin carta de motivación</p></div></li>
          <li><span className="club-step-number" aria-hidden="true">2</span><div><strong>Conversación corta con el equipo</strong><p>Para conocerte y ver dónde calzas mejor</p></div></li>
          <li><span className="club-step-number" aria-hidden="true">3</span><div><strong>Te sumas a un proyecto</strong><p>Con compañeros que te acompañan al partir</p></div></li>
        </ol>
        <p className="club-deadline">Cierre de postulaciones: <time dateTime="2026-09-12">12 SEP</time> · Segundo semestre 2026</p>
      </div>
    </section>
  );
}
