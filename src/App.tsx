import { useEffect } from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { Layout } from './components/Layout';
import { Home } from './pages/Home';
import { Candidatos } from './pages/Candidatos';
import { Buscar } from './pages/Buscar';
import { Termos } from './pages/Termos';
import { SITE_NAME, SLOGAN } from './config';

const BASE_TITLE = `${SITE_NAME} — ${SLOGAN}`;

function PageTitle() {
  const { pathname } = useLocation();
  useEffect(() => {
    const titles: Record<string, string> = {
      '/': BASE_TITLE,
      '/candidatos': `Portal do Candidato | ${SITE_NAME}`,
      '/buscar': `Portal da Empresa | ${SITE_NAME}`,
      '/termos': `Termos de Uso e Política de Privacidade | ${SITE_NAME}`,
    };
    document.title = titles[pathname] ?? BASE_TITLE;
  }, [pathname]);
  return null;
}

function App() {
  return (
    <BrowserRouter>
      <PageTitle />
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="candidatos" element={<Candidatos />} />
          <Route path="buscar" element={<Buscar />} />
          <Route path="termos" element={<Termos />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
