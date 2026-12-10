import { useEffect } from 'react';
import { Route, Routes, useLocation } from 'react-router-dom';
import SiteHeader from './components/SiteHeader.jsx';
import SiteFooter from './components/SiteFooter.jsx';
import CartDrawer from './components/CartDrawer.jsx';
import CursorLens from './components/CursorLens.jsx';
import JuiceProgress from './components/JuiceProgress.jsx';
import Home from './pages/Home.jsx';
import FlavorDetail from './pages/FlavorDetail.jsx';
import Research from './pages/Research.jsx';
import NotFound from './pages/NotFound.jsx';

function ScrollManager() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const target = document.querySelector(hash);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        return;
      }
    }
    // A new page should start at its top even though the document uses
    // smooth scrolling for in-page anchors.
    const html = document.documentElement;
    const previous = html.style.scrollBehavior;
    html.style.scrollBehavior = 'auto';
    window.scrollTo(0, 0);
    html.style.scrollBehavior = previous;
  }, [pathname, hash]);

  return null;
}

export default function App() {
  return (
    <>
      <ScrollManager />
      <CursorLens />
      <JuiceProgress />
      <SiteHeader />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/flavors/:slug" element={<FlavorDetail />} />
          <Route path="/research" element={<Research />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <SiteFooter />
      <CartDrawer />
    </>
  );
}
