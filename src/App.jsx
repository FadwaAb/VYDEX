import React, { useState, useEffect, useRef } from 'react';
import Sidebar from './components/Home/Sidebar';
import Header from './components/Home/Header';
import HeroSection from './components/Home/HeroSection';
import BestSellers from './components/Home/BestSellers';
import PromoBanners from './components/Home/PromoBanners';
import HowItWorks from './components/Home/HowItWorks';
import TopCategories from './components/Home/TopCategories';
import MapSection from './components/Home/MapSection';
import Footer from './components/Home/Footer';

import './App.css';

// L'adresse #/laptops affiche la page Laptops, sinon l'accueil
const getPage = () => (window.location.hash === '#/laptops' ? 'laptops' : 'home');

function App() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [page, setPage] = useState(getPage);
  const topRef = useRef(null);

  const closeSidebar = () => setIsSidebarOpen(false);
  const toggleSidebar = () => setIsSidebarOpen(prev => !prev);

  const navigate = (target) => {
    window.location.hash = target === 'laptops' ? '/laptops' : '/';
    closeSidebar();
  };

  // Kaykhdem 7ta m3a les boutons "retour" w "suivant" dyal navigateur
  useEffect(() => {
    const onHashChange = () => setPage(getPage());
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  // Tle3 l-fo9 ملي tbdel l-page
  useEffect(() => {
    topRef.current?.scrollIntoView({ block: 'end' });
  }, [page]);

  // Block scroll ديال الصفحة ملي السايدبار محلول فـ mobile
  useEffect(() => {
    document.body.style.overflow = isSidebarOpen ? 'hidden' : '';

    return () => {
      document.body.style.overflow = '';
    };
  }, [isSidebarOpen]);

  return (
    <div className="app">

      <div className="app-layout">

        <Sidebar
          isOpen={isSidebarOpen}
          onClose={closeSidebar}
          activePage={page}
          onNavigate={navigate}
        />

        <div className="main-wrapper">

          <Header
            onMenuClick={toggleSidebar}
            isSidebarOpen={isSidebarOpen}
          />

          <main className="page-content">

            <div ref={topRef} />

            {page === 'laptops' ? (
              <Laptops onNavigateHome={() => navigate('home')} />
            ) : (
              <>
                <HeroSection />

                <BestSellers />

                <PromoBanners />

                <TopCategories />

                <HowItWorks />

                <MapSection />
              </>
            )}

            <Footer />

          </main>

        </div>

      </div>

    </div>
  );
}

export default App;