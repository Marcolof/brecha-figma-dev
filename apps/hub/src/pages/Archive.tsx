import { Link } from 'react-router-dom';
import BackTitle from '../components/BackTitle';
import Icon from '../components/Icon';
import StatusTag from '../components/StatusTag';
import { hubModules } from '../hub.config';
import { categories, diffRoute, itemsOf } from '../lib/diferencias';
import h from './Home.module.css';
import s from './Brechas.module.css';

// Versión anterior del hub (hasta el 16/11/2026): se conserva para consulta, marcada como deprecada.
export default function Archive() {
  const total = categories.reduce((n, c) => n + itemsOf(c.id).length, 0);
  const docs = hubModules.reduce((n, m) => n + m.docs.length, 0);
  return (
    <>
      <header className={s.intro}>
        <BackTitle title="Versión anterior" className={s.title} />
      </header>
      <p className={s.archiveNote}>
        <strong>Deprecada.</strong> Es el hub hasta el 16/11/2026: Design System contra la landing de producción, auditoría del flujo del 10/11 y revisiones de UX del
        11 al 16/11. La web DEV y Figma cambiaron desde entonces; el estado vigente está en «Brechas Figma · web DEV · prototipo».
      </p>
      <ul className={h.grid}>
        <li>
          <Link to={diffRoute(categories[0]?.id ?? 'componentes')} className={h.card}>
            <span className={h.icon}>
              <Icon name="diff" />
            </span>
            <span className={h.cardTitle}>Diferencias (anterior)</span>
            <span className={h.cardDesc}>{total} diferencias entre Figma y la web, con capturas lado a lado.</span>
            <StatusTag status="Deprecada" />
          </Link>
        </li>
        <li>
          <Link to="/documentacion" className={h.card}>
            <span className={h.icon}>
              <Icon name="docs" />
            </span>
            <span className={h.cardTitle}>Documentación (anterior)</span>
            <span className={h.cardDesc}>{docs} documentos: auditoría, planes, tareas de Figma y DEV, y handoff.</span>
            <StatusTag status="Deprecada" />
          </Link>
        </li>
      </ul>
    </>
  );
}
