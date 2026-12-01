import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import ContactModal from './components/ContactModal';
import UserCursor from './components/UserCursor';
import TilesLoader from './components/TilesLoader';
import HomePage from './pages/HomePage';
import AboutPage from './pages/AboutPage';
import CapabilitiesPage from './pages/CapabilitiesPage';
import ProductsPage from './pages/ProductsPage';
import IndustriesPage from './pages/IndustriesPage';
import ContactPage from './pages/ContactPage';
import AnimationsPage from './pages/AnimationsPage';
import LegalPage from './pages/LegalPage';
import CookieNotice from './components/CookieNotice';

const VALID_ROUTES = ['home', 'about', 'capabilities', 'products', 'industries', 'contact', 'animations', 'privacy-policy', 'cookie-policy'];

export default function App() {
  // Sync state with browser location/hash for seamless routing & back/forward buttons
  const getInitialRoute = () => {
    const hash = window.location.hash.replace('#', '').toLowerCase();
    return VALID_ROUTES.includes(hash) ? hash : 'home';
  };

  const [currentRoute, setCurrentRoute] = useState(getInitialRoute);
  const [isContactModalOpen, setIsContactModalOpen] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash.replace('#', '').toLowerCase();
      if (VALID_ROUTES.includes(hash)) {
        setCurrentRoute(hash);
      }
    };

    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const navigateTo = (routeId) => {
    setCurrentRoute(routeId);
    window.location.hash = routeId === 'home' ? '' : `#${routeId}`;
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Global site-wide scroll reveal animation for text, headings, and cards
  useEffect(() => {
    let observer;
    const timer = setTimeout(() => {
      const selectors = [
        '.display-title',
        '.section-title',
        '.subsection-title',
        '.label-eyebrow',
        '.body-large',
        '.editorial-card',
        '.product-card',
        '.process-step-card',
        '.cert-card'
      ].join(', ');

      const elements = document.querySelectorAll(selectors);

      observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add('is-revealed');
              observer.unobserve(entry.target);
            }
          });
        },
        {
          threshold: 0.12,
          rootMargin: '0px 0px -30px 0px'
        }
      );

      elements.forEach((el, index) => {
        el.classList.add('reveal-on-scroll');
        const rect = el.getBoundingClientRect();
        if (rect.top < window.innerHeight * 0.9) {
          // Staggered initial entrance for above-the-fold content
          setTimeout(() => {
            el.classList.add('is-revealed');
          }, Math.min(index * 60, 450));
        } else {
          observer.observe(el);
        }
      });
    }, 60);

    return () => {
      clearTimeout(timer);
      if (observer) observer.disconnect();
    };
  }, [currentRoute, isLoaded]);

  return (
    <div className="app-root" style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      {/* Editorial Tiles Preloader */}
      {!isLoaded && (
        <TilesLoader
          minTime={1.8}
          background="#FAF9F6"
          onComplete={() => setIsLoaded(true)}
        />
      )}

      {/* Interactive Figma/OriginKit-style User Cursor */}
      <UserCursor name="You" secondaryColor="#2D282A" />

      {/* Top Header */}
      <Header
        currentRoute={currentRoute}
        onNavigate={navigateTo}
        onOpenContact={() => setIsContactModalOpen(true)}
      />

      {/* Main Page View */}
      <div style={{ flex: 1 }}>
        {currentRoute === 'home' && (
          <HomePage
            onNavigate={navigateTo}
            onOpenContact={() => setIsContactModalOpen(true)}
          />
        )}
        {currentRoute === 'about' && (
          <AboutPage
            onNavigate={navigateTo}
            onOpenContact={() => setIsContactModalOpen(true)}
          />
        )}
        {currentRoute === 'capabilities' && (
          <CapabilitiesPage
            onNavigate={navigateTo}
            onOpenContact={() => setIsContactModalOpen(true)}
          />
        )}
        {currentRoute === 'products' && (
          <ProductsPage
            onNavigate={navigateTo}
            onOpenContact={() => setIsContactModalOpen(true)}
          />
        )}
        {currentRoute === 'industries' && (
          <IndustriesPage
            onNavigate={navigateTo}
            onOpenContact={() => setIsContactModalOpen(true)}
          />
        )}
        {currentRoute === 'contact' && (
          <ContactPage onNavigate={navigateTo} />
        )}
        {currentRoute === 'animations' && (
          <AnimationsPage />
        )}
        {(currentRoute === 'privacy-policy' || currentRoute === 'cookie-policy') && (
          <LegalPage type={currentRoute} onNavigate={navigateTo} />
        )}
      </div>

      {/* Universal Footer */}
      <Footer
        onNavigate={navigateTo}
        onOpenContact={() => setIsContactModalOpen(true)}
      />

      {/* Interactive Global Contact Modal */}
      <ContactModal
        isOpen={isContactModalOpen}
        onClose={() => setIsContactModalOpen(false)}
        onNavigate={(routeId) => {
          setIsContactModalOpen(false);
          navigateTo(routeId);
        }}
      />

      {isLoaded && <CookieNotice onNavigate={navigateTo} />}
    </div>
  );
}
