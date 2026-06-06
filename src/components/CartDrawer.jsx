import React from 'react';
import { useStore } from '../context/StoreContext';
import { X, Trash2, Shield, ArrowRight, Music, Video, ShoppingBag } from 'lucide-react';

const CartDrawer = ({ isOpen, onClose }) => {
  const { 
    cart, 
    cartTotal, 
    removeFromCart, 
    updateCartItemLicense, 
    navigateTo 
  } = useStore();

  if (!isOpen) return null;

  const handleCheckoutClick = () => {
    onClose();
    navigateTo('checkout');
  };

  return (
    <div style={{
      position: 'fixed',
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      zIndex: 200,
      display: 'flex',
      justifyContent: 'flex-end',
    }}>
      {/* Backdrop */}
      <div 
        onClick={onClose}
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          background: 'rgba(5, 7, 12, 0.7)',
          backdropFilter: 'blur(8px)',
          animation: 'fadeIn 0.25s ease-out'
        }} 
      />

      {/* Drawer Body */}
      <div className="glass-panel" style={{
        position: 'relative',
        width: '100%',
        maxWidth: '460px',
        height: '100%',
        background: 'rgba(10, 13, 22, 0.98)',
        borderLeft: '1px solid rgba(255, 255, 255, 0.08)',
        borderRadius: 0,
        display: 'flex',
        flexDirection: 'column',
        boxShadow: '-10px 0 40px rgba(0, 0, 0, 0.8)',
        animation: 'slideIn 0.3s cubic-bezier(0.16, 1, 0.3, 1)'
      }}>
        {/* Header */}
        <div style={{
          padding: '1.5rem',
          borderBottom: '1px solid var(--border-color)',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center'
        }}>
          <h3 style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '1.2rem' }}>
            <ShoppingBag className="neon-text-cyan" size={20} />
            <span>Shopping Cart</span>
          </h3>
          <button 
            onClick={onClose} 
            style={{ 
              color: 'var(--text-secondary)', 
              cursor: 'pointer', 
              transition: 'color 0.2s',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              width: '32px',
              height: '32px',
              borderRadius: '50%',
              backgroundColor: 'rgba(255,255,255,0.02)'
            }}
            onMouseEnter={(e) => e.currentTarget.style.color = '#fff'}
            onMouseLeave={(e) => e.currentTarget.style.color = 'var(--text-secondary)'}
          >
            <X size={18} />
          </button>
        </div>

        {/* Cart items list */}
        <div style={{
          flexGrow: 1,
          overflowY: 'auto',
          padding: '1.5rem',
          display: 'flex',
          flexDirection: 'column',
          gap: '1.25rem'
        }}>
          {cart.length === 0 ? (
            <div style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              height: '60%',
              color: 'var(--text-secondary)',
              gap: '1rem'
            }}>
              <ShoppingBag size={48} strokeWidth={1} style={{ opacity: 0.3 }} />
              <p style={{ fontSize: '0.95rem' }}>Your synthesizer bag is empty.</p>
              <button 
                onClick={() => { onClose(); navigateTo('store'); }}
                className="btn btn-cyan"
                style={{ fontSize: '0.75rem', padding: '0.5rem 1.25rem' }}
              >
                Go To Store
              </button>
            </div>
          ) : (
            cart.map((item, idx) => (
              <div 
                key={`${item.product.id}-${item.licenseType}`}
                style={{
                  display: 'flex',
                  gap: '1rem',
                  paddingBottom: '1.25rem',
                  borderBottom: '1px solid rgba(255,255,255,0.04)',
                  alignItems: 'flex-start'
                }}
              >
                {/* Icon display */}
                <div style={{
                  width: '50px',
                  height: '50px',
                  borderRadius: '8px',
                  background: item.product.type === 'audio' 
                    ? 'rgba(0, 242, 254, 0.08)' 
                    : 'rgba(157, 78, 221, 0.08)',
                  border: item.product.type === 'audio' 
                    ? '1px solid rgba(0, 242, 254, 0.15)' 
                    : '1px solid rgba(157, 78, 221, 0.15)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0
                }}>
                  {item.product.type === 'audio' 
                    ? <Music size={18} className="neon-text-cyan" /> 
                    : <Video size={18} className="neon-text-violet" />
                  }
                </div>

                {/* Details */}
                <div style={{ flexGrow: 1 }}>
                  <h4 style={{ fontSize: '0.9rem', fontWeight: '600', marginBottom: '0.25rem' }}>
                    {item.product.title}
                  </h4>
                  
                  {/* License Selector */}
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem', marginTop: '0.5rem' }}>
                    <Shield size={12} style={{ color: 'var(--text-secondary)' }} />
                    <select
                      value={item.licenseType}
                      onChange={(e) => updateCartItemLicense(item.product.id, item.licenseType, e.target.value)}
                      style={{
                        fontSize: '0.75rem',
                        background: 'rgba(10, 13, 22, 0.9)',
                        color: 'var(--text-primary)',
                        border: '1px solid var(--border-color)',
                        padding: '0.2rem 0.5rem',
                        borderRadius: '4px',
                        cursor: 'pointer',
                        outline: 'none'
                      }}
                    >
                      <option value="personal">Personal License</option>
                      <option value="commercial">Commercial Sync</option>
                      <option value="studio">Studio Broadcast</option>
                    </select>
                  </div>
                </div>

                {/* Pricing & Remove */}
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: '0.5rem', flexShrink: 0 }}>
                  <span className="neon-text-cyan" style={{ fontSize: '1rem', fontWeight: '700' }}>
                    ${item.price}
                  </span>
                  <button 
                    onClick={() => removeFromCart(item.product.id, item.licenseType)}
                    style={{ color: 'var(--text-muted)', cursor: 'pointer', transition: 'color 0.2s' }}
                    onMouseEnter={(e) => e.currentTarget.style.color = 'var(--accent-pink)'}
                    onMouseLeave={(e) => e.currentTarget.style.color = 'var(--text-muted)'}
                  >
                    <Trash2 size={14} />
                  </button>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer Area */}
        {cart.length > 0 && (
          <div style={{
            padding: '1.5rem',
            borderTop: '1px solid var(--border-color)',
            background: 'rgba(5, 7, 12, 0.4)'
          }}>
            {/* Totals */}
            <div style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              marginBottom: '1.5rem'
            }}>
              <span style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                Est. Total
              </span>
              <span className="neon-text-cyan" style={{ fontSize: '1.5rem', fontWeight: '800' }}>
                ${cartTotal}
              </span>
            </div>

            {/* Buttons */}
            <button 
              onClick={handleCheckoutClick}
              className="btn btn-primary"
              style={{ width: '100%', padding: '0.85rem 0', justifyContent: 'center' }}
            >
              <span>Proceed to Checkout</span>
              <ArrowRight size={16} />
            </button>
            
            <button 
              onClick={onClose}
              className="btn btn-secondary"
              style={{ width: '100%', marginTop: '0.75rem', padding: '0.85rem 0', justifyContent: 'center' }}
            >
              <span>Keep Shopping</span>
            </button>
          </div>
        )}
      </div>

      <style dangerouslySetInnerHTML={{__html: `
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @keyframes slideIn {
          from { transform: translateX(100%); }
          to { transform: translateX(0); }
        }
      `}} />
    </div>
  );
};

export default CartDrawer;
