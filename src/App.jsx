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
  useEffect(() => {
    if (prefersReducedMotion()) return;
    const ctx = gsap.context(() => {
      const main = document.querySelector('main');
      if (!main) return;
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
    return () => ctx.revert();
  }, []);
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
