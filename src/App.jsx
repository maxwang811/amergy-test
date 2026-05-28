import { Routes, Route, useLocation } from 'react-router-dom';
import { useEffect } from 'react';
import Header from './layout/Header.jsx';
import Footer from './layout/Footer.jsx';
import FloatingActions from './layout/FloatingActions.jsx';
import Home from './pages/Home.jsx';
import AboutUs from './pages/AboutUs.jsx';
import MeetTheTeam from './pages/MeetTheTeam.jsx';
import ProjectsGallery from './pages/ProjectsGallery.jsx';
import ContactUs from './pages/ContactUs.jsx';
import News from './pages/News.jsx';
import NewsPost from './pages/NewsPost.jsx';
import Investment from './pages/Investment.jsx';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
  }, [pathname]);
  return null;
}

export default function App() {
  return (
    <>
      <ScrollToTop />
      <Header />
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
