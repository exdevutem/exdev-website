import { useEffect, useState } from 'react';
import { getPublicCatalog } from '../../shared/services/contentService';
import { PublicMember, PublicProject } from '../../shared/types/content';
import './catalog.css';

const states = {
  activo: ['Activo', '#4fc3d4'],
  planificacion: ['En planificación', '#c9a227'],
  bloqueado: ['Bloqueado', '#d46b6b'],
  pausado: ['Pausado', '#c9a227'],
  completado: ['Completado', '#73c991'],
  cancelado: ['Cancelado', '#d46b6b'],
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
            {label} · {matching.filter(item => !value || category(item) === value).length}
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
              <strong style={{ color: states[item.estado][1] }}>● {states[item.estado][0]}</strong>
              {item.destacado && <span className="catalog-tag">Destacado</span>}
            </span>
            <strong className="catalog-name">{item.nombre}</strong>
            <span className="catalog-description">{item.descripcion_breve || item.descripcion}</span>
            <span className="catalog-card-footer">{item.miembros.length} {item.miembros.length === 1 ? 'persona' : 'personas'}{item.fecha_inicio && ` · ${item.fecha_inicio.slice(0, 4)}`}</span>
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
    <dialog className="catalog-detail" aria-labelledby="catalog-detail-title" ref={dialog => { if (dialog && !dialog.open) dialog.showModal(); }} onClose={close}>
      <form method="dialog"><button type="submit" aria-label="Cerrar detalle">✕</button></form>
      <h2 id="catalog-detail-title">{item.nombre}</h2>
      {'estado' in item ? <>
        <p style={{ color: states[item.estado][1] }}>{states[item.estado][0]}</p>
        <p>{item.descripcion || item.descripcion_breve}</p>
        {item.fecha_inicio && <p>{item.fecha_inicio.slice(0, 10)} — {item.fecha_fin?.slice(0, 10) || 'Sin fecha de término'}</p>}
        {item.miembros.length > 0 && <><h3>Equipo</h3><ul>{item.miembros.map(member => <li key={member.id}>{member.nombre}{member.funcion && ` · ${member.funcion}`}</li>)}</ul></>}
      </> : <>
        <p>{item.carrera}{item.anio_ingreso_carrera && ` · desde ${item.anio_ingreso_carrera}`}</p>
        <p>{item.roles.join(' · ')}</p>
        {item.especialidades.length > 0 && <ul>{item.especialidades.map(value => <li key={value}>{value}</li>)}</ul>}
      </>}
    </dialog>
  );
}
