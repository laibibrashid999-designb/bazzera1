
import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import HomePage from './pages/HomePage';
import CompanyPage from './pages/AboutPage';
import ProductsPage from './pages/ProductsPage';
import ContactPage from './pages/ContactPage';
import ProductionPage from './pages/ProductionPage';
import TradeShowsPage from './pages/TradeShowsPage';
import ProductDetailPage from './pages/ProductDetailPage';
import NotFoundPage from './pages/NotFoundPage';
import ChatWidget from './components/ChatWidget';
import { LanguageProvider } from './contexts/LanguageContext';

interface RouteState {
  hash: string;
  path: string;
  params: {
    category?: string;
    id?: string;
  };
}

const App: React.FC = () => {
  const [route, setRoute] = useState<RouteState>({ hash: '#/', path: '/', params: {} });
  const [scrollPosition, setScrollPosition] = useState(0);

  const handleScroll = () => {
    const position = window.pageYOffset;
    setScrollPosition(position);
  };

  useEffect(() => {
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);


  useEffect(() => {
    const handleHashChange = () => {
      const hashWithSharp = window.location.hash || '#/';
      const hash = hashWithSharp.slice(1) || '/';
      const parts = hash.split('/').filter(p => p);
      
      let newRoute: RouteState;

      if (parts[0] === 'product' && parts[1]) {
        newRoute = { hash: hashWithSharp, path: '/product/:id', params: { id: parts[1] } };
      } else if (parts[0] === 'products' && parts[1]) {
        newRoute = { hash: hashWithSharp, path: '/products/:category', params: { category: parts[1] } };
      } else if (parts[0] === 'about' && parts[1]) {
        newRoute = { hash: hashWithSharp, path: `/about/${parts[1]}`, params: {} };
      } else if (parts.length > 0) {
        newRoute = { hash: hashWithSharp, path: `/${parts[0]}`, params: {} };
      } else {
        newRoute = { hash: hashWithSharp, path: '/', params: {} };
      }
      
      setRoute(newRoute);
      window.scrollTo(0, 0);
    };

    window.addEventListener('hashchange', handleHashChange);
    
    if (window.location.hash === '' || window.location.hash === '#') {
      window.location.hash = '#/';
    }
    handleHashChange();

    return () => {
      window.removeEventListener('hashchange', handleHashChange);
    };
  }, []);

  const renderPage = () => {
    switch (route.path) {
      case '/':
        return <HomePage />;
      case '/products/:category':
        return <ProductsPage category={route.params.category || 'all'} />;
      case '/product/:id':
        return <ProductDetailPage id={route.params.id} />;
      case '/about':
      case '/about/company':
        return <CompanyPage />;
      case '/about/production':
        return <ProductionPage />;
      case '/about/tradeshows':
        return <TradeShowsPage />;
      case '/contact':
        return <ContactPage />;
      default:
        if (route.path === '/products' && !route.params.category) {
          return <ProductsPage category="all" />;
        }
        return <NotFoundPage />;
    }
  };

  return (
    <LanguageProvider>
      <div className="bg-dark-bg text-off-white font-sans antialiased overflow-x-hidden">
        <Header currentHash={route.hash} />
        
        <main 
          key={route.hash} 
          className="min-h-screen relative"
        >
          <div className="animate-fade-in-up" style={{ animationDuration: '0.8s' }}>
            {renderPage()}
          </div>
        </main>
        
        <Footer />
        <ChatWidget />
        
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className={`fixed bottom-24 right-5 sm:bottom-8 sm:right-8 bg-bezzera-red text-off-white p-3 rounded-full shadow-lg transition-all duration-300 transform hover:scale-110 z-40 ${scrollPosition > 400 ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4 pointer-events-none'}`}
          aria-label="Scroll to top"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 15l7-7 7 7" />
          </svg>
        </button>
      </div>
    </LanguageProvider>
  );
};

export default App;
