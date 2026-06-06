import React, { useState } from 'react';
import { StoreProvider, useStore } from './context/StoreContext';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Hero from './components/Hero';
import Store from './pages/Store';
import ProductDetails from './pages/ProductDetails';
import Checkout from './pages/Checkout';
import Dashboard from './pages/Dashboard';
import CartDrawer from './components/CartDrawer';
import AudioSynthPlayer from './components/AudioSynthPlayer';
import VJCanvasPreview from './components/VJCanvasPreview';
import { Sparkles, Music, Video, ArrowRight, Play, Check } from 'lucide-react';

const AppContent = () => {
  const { currentPage, navigateTo, products, playTrack } = useStore();
  const [cartOpen, setCartOpen] = useState(false);

  // Render the active virtual page view
  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return (
          <>
            <Hero />
            
            {/* Featured Section */}
            <section style={{ padding: '4rem 0', position: 'relative', zIndex: 5 }}>
              <div className="container">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '2.5rem', flexWrap: 'wrap', gap: '1rem' }}>
                  <div>
                    <h3 className="neon-text-violet" style={{ fontSize: '1.75rem', fontWeight: '800', marginBottom: '0.25rem' }}>
                      Featured Studio Releases
                    </h3>
                    <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
                      Take a glance at our trending audio tracks and high-definition video grids.
                    </p>
                  </div>
                  <button 
                    onClick={() => navigateTo('store')} 
                    className="btn btn-secondary"
                    style={{ display: 'flex', alignItems: 'center', gap: '0.35rem', fontSize: '0.8rem' }}
                  >
                    <span>View Entire Catalog</span>
                    <ArrowRight size={14} />
                  </button>
                </div>

                {/* Featured Products Grid */}
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '2rem' }}>
                  {products.slice(0, 3).map(product => (
                    <div 
                      key={product.id}
                      className="glass-panel"
                      style={{ display: 'flex', flexDirection: 'column', overflow: 'hidden' }}
                    >
                      {/* Thumbnail */}
                      <div style={{ height: '160px', overflow: 'hidden', background: '#07090e', position: 'relative' }}>
                        {product.type === 'video' ? (
                          <VJCanvasPreview preset={product.canvasPreset} height={160} />
                        ) : (
                          <div style={{
                            height: '100%',
                            background: 'linear-gradient(135deg, rgba(7,9,14,0.95) 0%, rgba(0, 242, 254, 0.1) 100%)',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center'
                          }}>
                            <Music size={28} className="neon-text-cyan" />
                          </div>
                        )}
                        <span style={{
                          position: 'absolute',
                          top: '0.5rem',
                          left: '0.5rem',
                          background: 'rgba(7, 9, 14, 0.8)',
                          padding: '0.15rem 0.4rem',
                          borderRadius: '4px',
                          fontSize: '0.65rem',
                          fontWeight: '700',
                          border: '1px solid rgba(255,255,255,0.05)'
                        }}>
                          {product.type === 'audio' ? 'AUDIO' : 'VIDEO'}
                        </span>
                      </div>

                      {/* Content */}
                      <div style={{ padding: '1.25rem', display: 'flex', flexDirection: 'column', flexGrow: 1 }}>
                        <span style={{ fontSize: '0.7rem', color: 'var(--accent-cyan)', textTransform: 'uppercase', fontWeight: '700', letterSpacing: '0.05em' }}>
                          {product.category}
                        </span>
                        <h4 style={{ fontSize: '0.95rem', fontWeight: '700', marginTop: '0.25rem', marginBottom: '0.5rem' }}>{product.title}</h4>
                        <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: '1.4', marginBottom: '1.25rem' }}>
                          {product.description.slice(0, 80)}...
                        </p>
                        
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 'auto' }}>
                          <span className="neon-text-cyan" style={{ fontSize: '1rem', fontWeight: '800' }}>
                            ${product.pricePersonal}
                          </span>
                          <button 
                            onClick={() => navigateTo('product', product.id)}
                            className="btn btn-secondary" 
                            style={{ padding: '0.4rem 0.85rem', fontSize: '0.75rem' }}
                          >
                            License Sandbox
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </section>

            {/* Quick Promo Area */}
            <section style={{ padding: '4rem 0 2rem 0', position: 'relative', zIndex: 5 }}>
              <div className="container">
                <div className="glass-panel" style={{
                  padding: '3rem 2.5rem',
                  background: 'linear-gradient(135deg, rgba(13, 17, 28, 0.9) 0%, rgba(157, 78, 221, 0.05) 100%)',
                  border: '1px solid rgba(157, 78, 221, 0.2)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  flexWrap: 'wrap',
                  gap: '2rem'
                }}>
                  <div style={{ maxWidth: '600px' }}>
                    <h3 style={{ fontSize: '1.75rem', fontWeight: '800', marginBottom: '0.75rem' }}>
                      Looking for custom audio plays or tailored motion graphics?
                    </h3>
                    <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem', lineHeight: '1.6' }}>
                      Our production studio offers full-service bespoke scoring, sound design, VJ loop editing, and interactive web visualizer builds. Let's collaborate to map your custom visual universe.
                    </p>
                  </div>
                  <button 
                    onClick={() => navigateTo('store')} 
                    className="btn btn-primary"
                    style={{ padding: '0.85rem 2rem' }}
                  >
                    <span>Request Studio Quote</span>
                  </button>
                </div>
              </div>
            </section>
          </>
        );
      case 'store':
        return <Store />;
      case 'product':
        return <ProductDetails onCartToggle={() => setCartOpen(true)} />;
      case 'checkout':
        return <Checkout />;
      case 'dashboard':
        return <Dashboard />;
      default:
        return <Hero />;
    }
  };

  return (
    <div style={{
      minHeight: '100vh',
      display: 'flex',
      flexDirection: 'column',
      position: 'relative',
      // Add padding at the bottom so the persistent audio player never blocks page contents
      paddingBottom: '120px'
    }}>
      {/* Floating Header */}
      <Navbar onCartToggle={() => setCartOpen(!cartOpen)} />

      {/* Main Pages content wrapper */}
      <main style={{ flexGrow: 1 }}>
        {renderPage()}
      </main>

      {/* Sliding Shop Cart Drawer */}
      <CartDrawer isOpen={cartOpen} onClose={() => setCartOpen(false)} />

      {/* Persistent Audio Synthesizer Engine & Player Bar */}
      <AudioSynthPlayer />

      {/* Global Footer */}
      <Footer />
    </div>
  );
};

function App() {
  return (
    <StoreProvider>
      <AppContent />
    </StoreProvider>
  );
}

export default App;
