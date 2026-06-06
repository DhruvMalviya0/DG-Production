import React, { useState } from 'react';
import { useStore } from '../context/StoreContext';
import { ShoppingCart, Library, Store, Disc, Sparkles } from 'lucide-react';

const Navbar = ({ onCartToggle }) => {
  const { cart, currentPage, navigateTo } = useStore();

  const cartItemsCount = cart.length;

  return (
    <nav className="fixed-nav-wrapper" style={{
      position: 'sticky',
      top: '1rem',
      left: '0',
      right: '0',
      zIndex: 90,
      margin: '0 auto',
      maxWidth: '1200px',
      padding: '0 1.5rem',
      pointerEvents: 'none' // allow clicking things behind outer margins
    }}>
      <div className="glass-panel" style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: '0.75rem 1.5rem',
        borderRadius: '16px',
        background: 'rgba(10, 13, 22, 0.75)',
        border: '1px solid rgba(255, 255, 255, 0.08)',
        backdropFilter: 'blur(16px)',
        boxShadow: '0 8px 32px 0 rgba(0, 0, 0, 0.37), 0 0 15px rgba(0, 242, 254, 0.05)',
        pointerEvents: 'auto' // re-enable clicks for navbar content
      }}>
        {/* Logo */}
        <div 
          onClick={() => navigateTo('home')} 
          style={{ 
            display: 'flex', 
            alignItems: 'center', 
            gap: '0.5rem', 
            cursor: 'pointer',
            fontWeight: '800',
            fontSize: '1.25rem',
            fontFamily: 'var(--font-title)',
            letterSpacing: '0.05em'
          }}
        >
          <Disc className="neon-text-cyan" style={{ animation: 'spin 8s linear infinite' }} size={24} />
          <span style={{ 
            background: 'linear-gradient(90deg, #fff 40%, var(--accent-cyan) 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent'
          }}>
            DG
          </span>
          <span className="neon-text-violet">PRODUCTION</span>
        </div>

        {/* Navigation links */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
          <button 
            onClick={() => navigateTo('store')}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.35rem',
              fontSize: '0.85rem',
              fontWeight: '600',
              textTransform: 'uppercase',
              color: currentPage === 'store' ? 'var(--accent-cyan)' : 'var(--text-secondary)',
              cursor: 'pointer',
              transition: 'color 0.2s',
              letterSpacing: '0.05em'
            }}
          >
            <Store size={15} />
            <span>Store</span>
          </button>

          <button 
            onClick={() => navigateTo('dashboard')}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.35rem',
              fontSize: '0.85rem',
              fontWeight: '600',
              textTransform: 'uppercase',
              color: currentPage === 'dashboard' ? 'var(--accent-cyan)' : 'var(--text-secondary)',
              cursor: 'pointer',
              transition: 'color 0.2s',
              letterSpacing: '0.05em'
            }}
          >
            <Library size={15} />
            <span>Library</span>
          </button>

          {/* Cart Icon */}
          <button 
            onClick={onCartToggle}
            style={{
              position: 'relative',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              width: '40px',
              height: '40px',
              borderRadius: '12px',
              background: cartItemsCount > 0 ? 'rgba(0, 242, 254, 0.1)' : 'rgba(255,255,255,0.03)',
              border: cartItemsCount > 0 ? '1px solid rgba(0, 242, 254, 0.25)' : '1px solid var(--border-color)',
              color: cartItemsCount > 0 ? 'var(--accent-cyan)' : 'var(--text-primary)',
              cursor: 'pointer',
              transition: 'all 0.2s'
            }}
            className="cart-nav-btn"
          >
            <ShoppingCart size={18} />
            {cartItemsCount > 0 && (
              <span style={{
                position: 'absolute',
                top: '-5px',
                right: '-5px',
                background: 'linear-gradient(135deg, var(--accent-pink), var(--accent-violet))',
                color: '#fff',
                fontSize: '0.7rem',
                fontWeight: '800',
                borderRadius: '50%',
                width: '18px',
                height: '18px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                boxShadow: '0 0 8px rgba(255, 0, 127, 0.5)',
                border: '1px solid rgba(255,255,255,0.2)'
              }}>
                {cartItemsCount}
              </span>
            )}
          </button>
        </div>
      </div>

      <style dangerouslySetInnerHTML={{__html: `
        .cart-nav-btn:hover {
          transform: translateY(-1px);
          border-color: var(--accent-cyan);
          color: var(--accent-cyan);
          box-shadow: 0 0 10px var(--accent-cyan-glow);
        }
      `}} />
    </nav>
  );
};

export default Navbar;
