// src/App.jsx
import React, { useEffect, useRef } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  HeroSection,
  WelcomeSection,
  SpaceInspiresSection,
  StatsSection,
  ParallaxSection,
  PerksSection,
  FinalSection
} from './components';
import AdminFloorPlansPage from './pages/AdminFloorPlansPage';
import AmenitiesSection from './components/AmenitiesSection';
import ProjectModelSection from './components/ProjectModelSection';
import ApartmentsRedesignPage from './pages/ApartmentsRedesignPage';
import AboutPage from './pages/AboutPage';

gsap.registerPlugin(ScrollTrigger);

function HomePage() {
  const mainRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo('.parallax-bg',
        { y: 0 },
        {
          y: 200,
          scrollTrigger: {
            trigger: '.hero-section',
            start: 'top top',
            end: 'bottom top',
            scrub: 1.5
          }
        }
      );
    }, mainRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={mainRef} className="bg-primary-dark font-sans antialiased overflow-x-hidden">
      <div className="fixed inset-0 pointer-events-none z-50 opacity-5">
        <div className="absolute inset-0 bg-grid-pattern"></div>
      </div>
      <HeroSection />
      <WelcomeSection />
      <SpaceInspiresSection />
      <AmenitiesSection />
      <ProjectModelSection />
      <StatsSection />
      <ParallaxSection />
      <PerksSection />
      <FinalSection />
    </div>
  );
}

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/apartments" element={<ApartmentsRedesignPage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/admin/floor-plans" element={<AdminFloorPlansPage />} />
      </Routes>
    </Router>
  );
}

export default App;
