import { useEffect } from 'react';
import { Route, Routes, useLocation } from 'react-router-dom';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import CaseStudy from './pages/CaseStudy';
import Home from './pages/Home';
import NotFound from './pages/NotFound';

export default function App() {
  const { pathname, hash } = useLocation();

  // New page → start at the top (unless we're jumping to a #section).
  useEffect(() => {
    if (!hash) window.scrollTo(0, 0);
  }, [pathname, hash]);

  return (
    <>
      <Header />
      {/* `key` replays the fade-in on every route change: a light page transition */}
      <main id="main" key={pathname} className="page-enter">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/work/:slug" element={<CaseStudy />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
    </>
  );
}
