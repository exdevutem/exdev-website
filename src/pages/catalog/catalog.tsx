import { useEffect, useState } from 'react';
import { getPublicCatalog } from '../../shared/services/contentService';
import { PublicMember, PublicProject } from '../../shared/types/content';
import './catalog.css';

const states = {
  planificacion: ['En planificación', '#c9a227', 'Se están definiendo objetivos, alcance, tareas, responsables y recursos.'],
  activo: ['Activo', '#4fc3d4', 'Está en ejecución o funciona de manera continua.'],
  bloqueado: ['Bloqueado', '#e06666', 'No puede avanzar por una dependencia o recurso faltante.'],
  pausado: ['Pausado', '#9a9aa8', 'Se detuvo temporalmente y podría retomarse.'],
  completado: ['Completado', '#6fbf73', 'Alcanzó su objetivo y se cerró correctamente.'],
  cancelado: ['Cancelado', '#8a8590', 'Se cerró sin completar su objetivo y no continuará.'],
};
const groups = [['activo', 'Activos'], ['titulado', 'Titulados'], ['trainee', 'Trainee']];
const leadershipRoles = new Set(['presidenta', 'presidente', 'vicepresidente', 'vicepresidenta', 'tesorera', 'tesorero', 'secretario', 'secretaria']);
const normalize = (value: string) => value.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
const initials = (name: string) => name.trim().split(/\s+/).slice(0, 2).map(part => part[0]).join('').toUpperCase();
const group = (member: PublicMember) => ['titulado', 'trainee'].find(role => member.roles.some(value => normalize(value) === role)) ?? 'activo';

export default function Catalog({ kind }: { kind: 'projects' | 'members' }) {
  const [records, setRecords] = useState<(PublicMember | PublicProject)[]>([]);
  const [status, setStatus] = useState<'loading' | 'error' | 'ready'>('loading');
  const [query, setQuery] = useState('');
  const [filter, setFilter] = useState('');
  const [specialty, setSpecialty] = useState('');
  const [selected, setSelected] = useState<PublicMember | PublicProject>();
  const projects = kind === 'projects';
  const title = projects ? 'Proyectos' : 'Miembros';

  useEffect(() => {
    const controller = new AbortController();
    getPublicCatalog(kind, controller.signal).then(data => {
      if (controller.signal.aborted) return;
      setRecords(data);
      setStatus('ready');
    }).catch(() => {
      if (!controller.signal.aborted) setStatus('error');
    });
    return () => controller.abort();
  }, [kind]);

  const specialties = Array.from(new Set(records.flatMap(item => 'especialidades' in item ? item.especialidades : []))).sort();
  const search = normalize(query.trim());
  const matching = records.filter(item => normalize('estado' in item
    ? [item.nombre, item.descripcion_breve].join(' ')
    : [item.nombre, item.carrera].join(' ')).includes(search));
  const options = projects ? Object.entries(states).map(([key, [label]]) => [key, label]) : groups;
  const category = (item: PublicMember | PublicProject) => 'estado' in item ? item.estado : group(item);
  const results = matching.filter(item => (!filter || category(item) === filter)
    && (!specialty || ('especialidades' in item && item.especialidades.includes(specialty))));
  if (projects) results.sort((a, b) => Number('destacado' in b && b.destacado) - Number('destacado' in a && a.destacado));
  const leadership = results.filter((item): item is PublicMember =>
    'roles' in item && group(item) === 'activo' && item.roles.some(role => leadershipRoles.has(normalize(role.trim()))));

  return (
    <main className="catalog-page">
      <header>
        <h1>{title}</h1>
        <p>{projects ? 'Todo lo que el club ha construido y lo que está construyendo ahora. Filtra por estado o busca por nombre.' : 'Las personas que construyen ExDev. Quienes ya egresaron siguen en la red como titulados.'}</p>
      </header>
      <input type="search" aria-label={projects ? 'Buscar proyecto' : 'Buscar por nombre o carrera'} placeholder={projects ? 'Buscar proyecto…' : 'Buscar por nombre o carrera…'} value={query} onChange={event => setQuery(event.target.value)} />
      <div className="catalog-filters" role="group" aria-label={projects ? 'Estado del proyecto' : 'Grupo de miembros'}>
        {[['', 'Todos'], ...options].map(([value, label]) => (
          <button key={value} type="button" aria-pressed={filter === value} onClick={() => setFilter(value)}>
            {projects && <Dot color={states[value as PublicProject['estado']]?.[1] ?? '#ddd'} />}
            {label} <span className="catalog-count">{matching.filter(item => !value || category(item) === value).length}</span>
          </button>
        ))}
      </div>
      {specialties.length > 0 && <div className="catalog-filters" role="group" aria-label="Especialidad">
        <strong>Especialidad</strong>
        {['', ...specialties].map(value => <button key={value} type="button" aria-pressed={specialty === value} onClick={() => setSpecialty(value)}>{value || 'Todas'}</button>)}
      </div>}
      {status === 'loading' && <p role="status">Cargando…</p>}
      {status === 'error' && <p role="alert">No pudimos cargar el listado en este momento.</p>}
      {status === 'ready' && results.length === 0 && <p>No hay resultados para estos filtros.</p>}
      {leadership.length > 0 && <section aria-labelledby="catalog-leadership">
        <h2 className="section-kicker" id="catalog-leadership">Directiva</h2>
        <div className="catalog-grid">
          {leadership.map(member => <button key={member.id} type="button" className="catalog-card catalog-leader" onClick={() => setSelected(member)}>
            <span className="catalog-person">
              <span aria-hidden="true" className="member-avatar">{initials(member.nombre)}</span>
              <span><small>{member.roles.join(' · ')}</small><strong>{member.nombre}</strong><small>{member.carrera}</small></span>
            </span>
          </button>)}
        </div>
      </section>}
      <section aria-label={title} className={`catalog-grid ${projects ? 'catalog-projects' : ''}`}>
        {results.filter(item => !('roles' in item && leadership.includes(item))).map(item => 'estado' in item ? (
          <button type="button" key={item.id} className="catalog-card" style={{ borderTopColor: states[item.estado][1] }} onClick={() => setSelected(item)}>
            <span className="catalog-card-row">
              <strong className="catalog-state" style={{ color: states[item.estado][1] }}><Dot color="currentColor" />{states[item.estado][0]}</strong>
              {item.destacado && <span className="catalog-featured">Destacado</span>}
            </span>
            <strong className="catalog-name">{item.nombre}</strong>
            <span className="catalog-description">{item.descripcion_breve || item.descripcion}</span>
            <span className="catalog-card-footer catalog-roster"><span>{item.miembros.slice(0, 4).map(m => <i className="catalog-avatar mini" key={m.id}>{initials(m.nombre)}</i>)} {item.miembros.length} {item.miembros.length === 1 ? 'persona' : 'personas'}</span><small>{period(item)}</small></span>
          </button>
        ) : (
          <button type="button" key={item.id} className="catalog-card" onClick={() => setSelected(item)}>
            <span className="catalog-person"><span aria-hidden="true" className="member-avatar">{initials(item.nombre)}</span>
              <span><strong>{item.nombre}</strong><small>{item.roles.join(' · ')}</small></span>
            </span>
            <span className="catalog-description">{item.carrera}{item.anio_ingreso_carrera && ` · desde ${item.anio_ingreso_carrera}`}</span>
            <span className="catalog-tags">{item.especialidades.map(value => <span className="catalog-tag" key={value}>{value}</span>)}</span>
          </button>
        ))}
      </section>
      {!projects && status === 'ready' && <p className="catalog-description">Solo se muestran los perfiles marcados como públicos.</p>}
      {selected && <Details item={selected} close={() => setSelected(undefined)} />}
    </main>
  );
}

function Details({ item, close }: { item: PublicMember | PublicProject; close: () => void }) {
  return (
    <dialog className={`catalog-detail drawer ${'estado' in item ? 'project-drawer' : ''}`} aria-labelledby="catalog-detail-title" ref={dialog => { if (dialog && !dialog.open) dialog.showModal(); }} onClose={close} onClick={event => {
      if (event.target === event.currentTarget && event.clientX < event.currentTarget.getBoundingClientRect().left) event.currentTarget.close();
    }}>
      <form method="dialog"><button type="submit" aria-label="Cerrar detalle">✕</button></form>
      {'estado' in item ? <>
        <strong className="catalog-state" style={{color: states[item.estado][1]}}><Dot color="currentColor" />{states[item.estado][0]}</strong>
        <h2 id="catalog-detail-title">{item.nombre}</h2>
        <small>{period(item)}</small>
        <p className="drawer-hint"><strong style={{color: states[item.estado][1]}}>{states[item.estado][0]}:</strong> {states[item.estado][2]}</p>
        <p className="drawer-copy">{item.descripcion || item.descripcion_breve}</p>
        <h3>Equipo · {item.miembros.length}</h3>
        {item.miembros.map(member => <div className="drawer-row" key={member.id}>
          <span className="catalog-avatar">{initials(member.nombre)}</span>
          <div><strong>{member.nombre}</strong><p>{member.funcion}</p></div><small>{period(member)}</small>
        </div>)}
      </> : <>
        <div className="drawer-person"><span className="catalog-avatar">{initials(item.nombre)}</span>
          <div><h2 id="catalog-detail-title">{item.nombre}</h2><b>{item.roles.join(' · ')}</b>
          <p>{item.carrera}{item.anio_ingreso_carrera && ` · ingreso ${item.anio_ingreso_carrera}`}</p></div></div>
        <div className="catalog-tags">{item.especialidades.map(value => <span className="catalog-tag" key={value}>{value}</span>)}</div>
        <h3>Roles en el club</h3>
        {(item.historial_roles ?? item.roles.map(nombre => ({nombre, estado:'activo', fecha_inicio:null}))).map(role =>
          <div className="drawer-row" key={role.nombre}><Dot color={role.estado === 'activo' ? '#4fc3d4' : '#8a8590'} /><strong>{role.nombre}</strong><small>{period(role)}</small></div>)}
        {item.proyectos && <><h3>Proyectos · {item.proyectos.length}</h3>{item.proyectos.map(project =>
          <div className="drawer-row" key={project.id}><Dot color={states[project.estado][1]} /><div><strong>{project.nombre}</strong><p>{project.funcion}</p></div><small>{period(project)}</small></div>)}</>}
      </>}
    </dialog>
  );
}

function Dot({ color }: { color: string }) {
  return <i aria-hidden="true" className="catalog-dot" style={{backgroundColor:color}} />;
}

function period(record: {fecha_inicio?: string | null; fecha_fin?: string | null}) {
  const month = (date: string) => new Intl.DateTimeFormat('es-CL', {month:'short', year:'numeric', timeZone:'UTC'}).format(new Date(date));
  return record.fecha_inicio ? `${month(record.fecha_inicio)} — ${record.fecha_fin ? month(record.fecha_fin) : 'hoy'}` : '';
}
