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
  // 'instant' skips the CSS smooth scroll, which would otherwise animate up from the old position.
  useEffect(() => {
    if (!hash) window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
  }, [pathname, hash]);

  return (
    <>
      <Header />
      {/* `key` replays the fade-in on every route change: a light page transition.
          tabIndex lets the skip link move keyboard focus here. */}
      <main id="main" key={pathname} tabIndex={-1} className="page-enter focus:outline-none">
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
