import { Link } from 'react-router-dom';
import Icon from '../components/Icon';
import StatusTag from '../components/StatusTag';
import { hubModules, project, type IconName } from '../hub.config';
import { formatDate, syncedAt } from '../lib/content';
import { brechas } from '../lib/brechas';
import s from './Home.module.css';

interface HubCard {
  to: string;
  icon: IconName;
  title: string;
  description: string;
  status: string;
}

export default function Hub() {
  const cards: HubCard[] = [
    {
      to: '/brechas/alta',
      icon: 'diff',
      title: 'Brechas Figma · web DEV · prototipo',
      description: `${brechas.items.length} puntos del envío internacional sin y con fines comerciales: alta, Mis envíos y Gestionar. Relevado el 01/12/2026 y actualizado el 04/12, el 17/12 y el 18/12/2026 (QA).`,
      status: 'Vigente',
    },
    {
      to: '/anterior',
      icon: 'docs',
      title: 'Versión anterior',
      description: 'Diferencias y documentación hasta el 16/11/2026 (Design System contra la landing y auditoría del 10/11).',
      status: 'Deprecada',
    },
  ];

  return (
    <>
      <section className={s.intro}>
        <h1 className={s.title}>{project.name}</h1>
        <p className={s.version}>
          {project.client} · versión <strong>{project.version}</strong> · contenido al {formatDate(syncedAt)}
        </p>
      </section>

      <ul className={s.grid}>
        {cards.map((c) => (
          <li key={c.to}>
            <Link to={c.to} className={s.card}>
              <span className={s.icon}>
                <Icon name={c.icon} />
              </span>
              <span className={s.cardTitle}>{c.title}</span>
              <span className={s.cardDesc}>{c.description}</span>
              <StatusTag status={c.status} />
            </Link>
          </li>
        ))}
      </ul>
    </>
  );
}
