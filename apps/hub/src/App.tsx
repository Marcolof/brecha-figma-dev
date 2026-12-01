import { useEffect } from 'react';
import { Navigate, Route, Routes, useLocation } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import Hub from './pages/Hub';
import ModulePage from './pages/ModulePage';
import DocPage from './pages/DocPage';
import NotFound from './pages/NotFound';
import DiffList from './pages/DiffList';
import DiffDetail from './pages/DiffDetail';
import BrechasList from './pages/BrechasList';
import BrechasDetail from './pages/BrechasDetail';
import Archive from './pages/Archive';

function ScrollToTop() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (!hash) window.scrollTo(0, 0);
  }, [pathname, hash]);
  return null;
}

export default function App() {
  return (
    <Layout>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<Hub />} />
        <Route path="/brechas" element={<Navigate to="/brechas/alta" replace />} />
        <Route path="/brechas/:tab" element={<BrechasList />} />
        <Route path="/brechas/:tab/:num" element={<BrechasDetail />} />
        <Route path="/anterior" element={<Archive />} />
        <Route path="/diferencias" element={<Navigate to="/diferencias/componentes" replace />} />
        <Route path="/diferencias/:tab" element={<DiffList />} />
        <Route path="/diferencias/:tab/:id" element={<DiffDetail />} />
        <Route path="/documentacion" element={<Home />} />
        <Route path="/m/:moduleId" element={<ModulePage />} />
        <Route path="/doc/*" element={<DocPage />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </Layout>
  );
}
