import type { ReactNode } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { project } from '../hub.config';
import s from './Layout.module.css';

export default function Layout({ children }: { children: ReactNode }) {
  const { pathname } = useLocation();
  const inOld = /^\/(documentacion|m|doc|diferencias|anterior)(\/|$)/.test(pathname);
  const inBrechas = /^\/brechas(\/|$)/.test(pathname);
  const showBanner = inOld && pathname !== '/anterior';
  return (
    <div className={s.shell}>
      <header className={s.header}>
        <div className={s.headerInner}>
          <Link to="/" className={s.brand} aria-label="Ir al Hub">
            <span className={s.mark} aria-hidden="true" />
            <span>
              <span className={s.name}>{project.name}</span>
              <span className={s.client}>{project.client}</span>
            </span>
          </Link>
          <nav className={s.nav} aria-label="Secciones">
            <NavLink to="/brechas/alta" className={() => `${s.navLink} ${inBrechas ? s.navActive : ''}`} aria-current={inBrechas ? 'page' : undefined}>
              Brechas
            </NavLink>
            <NavLink to="/anterior" className={() => `${s.navLink} ${inOld ? s.navActive : ''}`} aria-current={inOld ? 'page' : undefined}>
              Versión anterior
            </NavLink>
          </nav>
        </div>
      </header>
      <main className={s.main}>
        {showBanner && (
          <p className={s.oldBanner}>
            <strong>Versión anterior (deprecada).</strong> Este contenido es del 16/11/2026 o antes.{' '}
            <Link to="/brechas/alta">Ver las brechas vigentes →</Link>
          </p>
        )}
        {children}
      </main>
    </div>
  );
}
