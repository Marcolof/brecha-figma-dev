import { Link, useParams } from 'react-router-dom';
import { brechaByNum, brechaImage, brechaRoute, brechaTabs, brechasOf, ownerLabel, stateLabel, type BrechaSide } from '../lib/brechas';
import NotFound from './NotFound';
import s from './Brechas.module.css';

function Panel({ label, side }: { label: string; side: BrechaSide }) {
  const url = brechaImage(side.image);
  return (
    <figure className={`${s.panel} ${s['panel_' + side.state]}`}>
      <header className={s.panelHead}>
        <span className={s.panelLabel}>{label}</span>
        <span className={`${s.mark} ${s['st_' + side.state]}`}>{stateLabel[side.state]}</span>
      </header>
      <div className={s.stage}>
        {url ? (
          <a href={url} target="_blank" rel="noreferrer" className={s.shot} title="Abrir la captura en tamaño completo">
            <img src={url} alt={`${label}: ${side.text}`} loading="lazy" />
          </a>
        ) : (
          <p className={s.noShot}>{side.state === 'na' ? 'No implementado o no aplica' : 'Sin captura'}</p>
        )}
      </div>
      <figcaption className={s.caption}>{side.text}</figcaption>
    </figure>
  );
}

export default function BrechasDetail() {
  const { tab = '', num = '' } = useParams();
  const it = brechaByNum(tab, num);
  const tabInfo = brechaTabs.find((t) => t.id === tab);
  if (!it || !tabInfo) return <NotFound />;

  const list = brechasOf(tab);
  const i = list.findIndex((x) => x.num === it.num);
  const prev = list[i - 1];
  const next = list[i + 1];

  return (
    <>
      <nav className={s.crumbs} aria-label="Ruta">
        <Link to={brechaRoute(tab)}>Brechas</Link>
        <span aria-hidden="true">/</span>
        <Link to={brechaRoute(tab)}>{tabInfo.title}</Link>
        <span aria-hidden="true">/</span>
        <span>{it.group}</span>
      </nav>

      <header className={s.detailHead}>
        <p className={s.detailNum}>{it.num}</p>
        <h1 className={s.title}>{it.title}</h1>
        <span className={s.tags}>
          {it.owners.map((o) => (
            <span key={o} className={`${s.owner} ${s['own_' + o]}`}>
              {ownerLabel[o]}
            </span>
          ))}
        </span>
      </header>

      {it.observacion && <p className={s.observacion}>{it.observacion}</p>}

      <section className={s.grid3} aria-label="Comparación Figma, web DEV y prototipo">
        <Panel label="Figma" side={it.figma} />
        <Panel label="Web DEV" side={it.dev} />
        <Panel label="Prototipo" side={it.proto} />
      </section>
      <p className={s.hint}>Tocá una captura para verla en tamaño completo.</p>

      <dl className={s.facts}>
        <div>
          <dt>Referencia</dt>
          <dd>{it.ref}</dd>
        </div>
        <div>
          <dt>Qué ajustar</dt>
          <dd>{it.ajustar}</dd>
        </div>
      </dl>

      <nav className={s.pager} aria-label="Otros puntos">
        {prev ? (
          <Link to={brechaRoute(tab, prev.num)} className={s.pagerLink}>
            <span className={s.pagerHint}>← {prev.num}</span>
            <span>{prev.title}</span>
          </Link>
        ) : (
          <span />
        )}
        {next && (
          <Link to={brechaRoute(tab, next.num)} className={`${s.pagerLink} ${s.pagerNext}`}>
            <span className={s.pagerHint}>{next.num} →</span>
            <span>{next.title}</span>
          </Link>
        )}
      </nav>
    </>
  );
}
