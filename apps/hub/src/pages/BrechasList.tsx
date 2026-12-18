import { Link, NavLink, Navigate, useParams } from 'react-router-dom';
import BackTitle from '../components/BackTitle';
import { brechas, brechasOf, brechaRoute, brechaTabs, groupBrechas, ownerLabel, type Owner } from '../lib/brechas';
import s from './Brechas.module.css';

const OWNERS: Owner[] = ['DEV', 'Pedido', 'Prototipo', 'Figma', 'Decidir'];

export default function BrechasList() {
  const { tab = '' } = useParams();
  const current = brechaTabs.find((t) => t.id === tab);
  if (!current) return brechaTabs[0] ? <Navigate to={brechaRoute(brechaTabs[0].id)} replace /> : null;

  const items = brechasOf(current.id);
  const count = (o: Owner) => items.filter((i) => i.owners.includes(o)).length;

  return (
    <>
      <header className={s.intro}>
        <BackTitle title={brechas.title} className={s.title} />
        <p className={s.lead}>
          {brechas.scope} · relevado el 01/12/2026 y actualizado el 04/12, el 17/12 y el 18/12/2026. Cada punto compara la pantalla de Figma, la web DEV (dev2 o QA) y el prototipo, y dice cuál es la referencia y qué lado
          hay que ajustar.
        </p>
        <ul className={s.notes}>
          {brechas.notes.map((n) => (
            <li key={n}>{n}</li>
          ))}
        </ul>
      </header>

      <nav className={s.tabs} aria-label="Pantallas">
        {brechaTabs.map((t) => (
          <NavLink key={t.id} to={brechaRoute(t.id)} className={({ isActive }) => `${s.tab} ${isActive ? s.tabActive : ''}`}>
            {t.title}
            <span className={s.count}>{brechasOf(t.id).length}</span>
          </NavLink>
        ))}
      </nav>

      <p className={s.summary}>
        {items.length} puntos
        {OWNERS.map((o) =>
          count(o) > 0 ? (
            <span key={o}>
              {' '}
              · <span className={`${s.owner} ${s['own_' + o]}`}>{ownerLabel[o]}</span> {count(o)}
            </span>
          ) : null,
        )}
      </p>

      {groupBrechas(items).map((g) => (
        <section key={g.group} className={s.group}>
          <h2 className={s.groupTitle}>{g.group}</h2>
          <ul className={s.list}>
            {g.items.map((it) => (
              <li key={it.num}>
                <Link to={brechaRoute(current.id, it.num)} className={s.row}>
                  <span className={s.num}>{it.num}</span>
                  <span className={s.rowBody}>
                    <span className={s.rowTitle}>{it.title}</span>
                    <span className={s.marks}>
                      <span className={`${s.mark} ${s['st_' + it.dev.state]}`}>DEV</span>
                      <span className={`${s.mark} ${s['st_' + it.proto.state]}`}>Prototipo</span>
                      <span className={s.refText}>Referencia: {it.ref}</span>
                    </span>
                    <span className={s.tags}>
                      {it.owners.map((o) => (
                        <span key={o} className={`${s.owner} ${s['own_' + o]}`}>
                          {ownerLabel[o]}
                        </span>
                      ))}
                    </span>
                  </span>
                  <svg className={s.chevron} width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="m9 6 6 6-6 6" />
                  </svg>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </>
  );
}
