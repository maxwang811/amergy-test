import { Routes, Route, useLocation } from 'react-router-dom';
import { useEffect } from 'react';
import Header from './layout/Header.jsx';
import Footer from './layout/Footer.jsx';
import FloatingActions from './layout/FloatingActions.jsx';
import ScrollProgressBar from './components/ScrollProgressBar.jsx';
import AmbientLayer from './components/AmbientLayer.jsx';
import Home from './pages/Home.jsx';
import AboutUs from './pages/AboutUs.jsx';
import MeetTheTeam from './pages/MeetTheTeam.jsx';
import ProjectsGallery from './pages/ProjectsGallery.jsx';
import ContactUs from './pages/ContactUs.jsx';
import News from './pages/News.jsx';
import NewsPost from './pages/NewsPost.jsx';
import Investment from './pages/Investment.jsx';
import {
  gsap,
  killAllTriggers,
  refreshTriggers,
  prefersReducedMotion,
} from './lib/scroll/gsap.js';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
  }, [pathname]);
  return null;
}

/**
 * Cleans up any GSAP ScrollTriggers from the previous route and refreshes
 * once the new route has mounted, so triggers don't leak across navigations.
 */
function RouteScrollSync() {
  const { pathname } = useLocation();
  useEffect(() => {
    // #region agent log
    try {
      const before = (window.ScrollTrigger || (window).gsap?.core?.ScrollTrigger);
      fetch('http://127.0.0.1:7777/ingest/a41b0ce4-5810-49fc-a7b1-b390173e27d2', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'X-Debug-Session-Id': '814684' },
        body: JSON.stringify({ sessionId: '814684', location: 'App.jsx:RouteScrollSync', message: 'route-sync-kill', data: { pathname }, timestamp: Date.now() }),
      }).catch(() => {});
    } catch (_) {}
    // #endregion
    killAllTriggers();
    const id = requestAnimationFrame(() => {
      requestAnimationFrame(() => refreshTriggers());
    });
    return () => cancelAnimationFrame(id);
  }, [pathname]);
  return null;
}

/**
 * Writes a `--page-progress` CSS variable (0 → 1) on <main> as the user
 * scrolls the whole document. CSS in _scroll.scss uses this to deepen the
 * page background tint subtly, an Apple-style touch.
 */
function PageProgressTint() {
  const { pathname } = useLocation();
  useEffect(() => {
    if (prefersReducedMotion()) return;
    let ctx;
    // RouteScrollSync.killAllTriggers() runs on each navigation, so rebuild
    // this trigger after layout for the new route has settled.
    const raf1 = requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        ctx = gsap.context(() => {
          const main = document.querySelector('main');
          if (!main) return;
          gsap.set(main, { '--page-progress': 0 });
          gsap.to(main, {
            '--page-progress': 1,
            ease: 'none',
            scrollTrigger: {
              trigger: document.documentElement,
              start: 'top top',
              end: 'bottom bottom',
              scrub: 0.3,
            },
          });
        });
      });
    });
    return () => {
      cancelAnimationFrame(raf1);
      if (ctx) ctx.revert();
    };
  }, [pathname]);
  return null;
}

export default function App() {
  return (
    <>
      <ScrollToTop />
      <RouteScrollSync />
      <PageProgressTint />
      <AmbientLayer />
      <Header />
      <ScrollProgressBar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about-us" element={<AboutUs />} />
        <Route path="/meet-the-team" element={<MeetTheTeam />} />
        <Route path="/projects-gallery" element={<ProjectsGallery />} />
        <Route path="/investment" element={<Investment />} />
        <Route path="/contact-us" element={<ContactUs />} />
        <Route path="/news-list" element={<News />} />
        <Route path="/news-list/:slug" element={<NewsPost />} />
      </Routes>
      <FloatingActions />
      <Footer />
    </>
  );
}
