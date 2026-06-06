import React, { useState } from 'react';
import { useStore } from '../context/StoreContext';
import { CreditCard, ArrowLeft, ShieldCheck, ShoppingBag, Loader2, Sparkles } from 'lucide-react';

const Checkout = () => {
  const { cart, cartTotal, checkout, navigateTo } = useStore();

  const [form, setForm] = useState({
    name: '',
    email: '',
    cardNum: '',
    expiry: '',
    cvv: ''
  });

  const [errors, setErrors] = useState({});
  const [isProcessing, setIsProcessing] = useState(false);

  const handleInputChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
    // clear error for that field
    if (errors[e.target.name]) {
      setErrors({ ...errors, [e.target.name]: '' });
    }
  };

  const validateForm = () => {
    const newErrors = {};
    if (!form.name.trim()) newErrors.name = 'Full name is required';
    
    if (!form.email.trim()) {
      newErrors.email = 'Email address is required';
    } else if (!/\S+@\S+\.\S+/.test(form.email)) {
      newErrors.email = 'Please enter a valid email';
    }

    // Card details check
    const cleanCard = form.cardNum.replace(/\s+/g, '');
    if (!cleanCard) {
      newErrors.cardNum = 'Card number is required';
    } else if (cleanCard.length < 15 || cleanCard.length > 16 || isNaN(cleanCard)) {
      newErrors.cardNum = 'Card number must be 15 or 16 digits';
    }

    if (!form.expiry) {
      newErrors.expiry = 'Expiry date is required';
    } else if (!/^(0[1-9]|1[0-2])\/?([0-9]{2})$/.test(form.expiry)) {
      newErrors.expiry = 'Use MM/YY format';
    }

    if (!form.cvv) {
      newErrors.cvv = 'CVV is required';
    } else if (form.cvv.length !== 3 || isNaN(form.cvv)) {
      newErrors.cvv = 'CVV must be 3 digits';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    setIsProcessing(true);

    // Simulate processing payment gateway
    setTimeout(() => {
      setIsProcessing(false);
      checkout(); // clear cart, add to library, and route to dashboard
    }, 1800);
  };

  if (cart.length === 0) {
    return (
      <div className="container" style={{ paddingTop: '5rem', textAlign: 'center', minHeight: '80vh' }}>
        <h3>Your checkout queue is empty.</h3>
        <button onClick={() => navigateTo('store')} className="btn btn-primary" style={{ marginTop: '1.5rem' }}>
          Back to Store
        </button>
      </div>
    );
  }

  return (
    <div className="container" style={{ paddingTop: '2.5rem', minHeight: '100vh' }}>
      
      {/* Title */}
      <div style={{ marginBottom: '2.5rem' }}>
        <button 
          onClick={() => navigateTo('store')} 
          style={{ display: 'flex', alignItems: 'center', gap: '0.35rem', color: 'var(--text-secondary)', cursor: 'pointer', fontSize: '0.85rem', marginBottom: '1rem' }}
        >
          <ArrowLeft size={14} /> Back to Store
        </button>
        <h2 style={{ fontSize: '2rem', fontWeight: '800' }}>Secure Checkout</h2>
      </div>

      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
        gap: '3rem',
        alignItems: 'start'
      }}>
        
        {/* Left Column: Checkout Payment Form */}
        <div className="glass-panel" style={{ padding: '2rem' }}>
          <h3 style={{ fontSize: '1.1rem', marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <CreditCard size={18} className="neon-text-cyan" />
            <span>Simulated Card Payment Gate</span>
          </h3>

          <form onSubmit={handleSubmit}>
            {/* Full Name */}
            <div className="form-group">
              <label className="form-label">Cardholder Name</label>
              <input
                type="text"
                name="name"
                value={form.name}
                onChange={handleInputChange}
                className="form-input"
                placeholder="John Doe"
                disabled={isProcessing}
              />
              {errors.name && <span style={{ color: 'var(--accent-pink)', fontSize: '0.75rem', marginTop: '0.25rem', display: 'block' }}>{errors.name}</span>}
            </div>

            {/* Email */}
            <div className="form-group">
              <label className="form-label">Email for Asset Delivery</label>
              <input
                type="email"
                name="email"
                value={form.email}
                onChange={handleInputChange}
                className="form-input"
                placeholder="john.doe@example.com"
                disabled={isProcessing}
              />
              {errors.email && <span style={{ color: 'var(--accent-pink)', fontSize: '0.75rem', marginTop: '0.25rem', display: 'block' }}>{errors.email}</span>}
            </div>

            {/* Card Number */}
            <div className="form-group">
              <label className="form-label">Credit Card Number</label>
              <input
                type="text"
                name="cardNum"
                value={form.cardNum}
                onChange={handleInputChange}
                className="form-input"
                placeholder="4111 2222 3333 4444"
                disabled={isProcessing}
              />
              {errors.cardNum && <span style={{ color: 'var(--accent-pink)', fontSize: '0.75rem', marginTop: '0.25rem', display: 'block' }}>{errors.cardNum}</span>}
            </div>

            {/* Expiry & CVV */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.25rem' }}>
              <div className="form-group">
                <label className="form-label">Expiry (MM/YY)</label>
                <input
                  type="text"
                  name="expiry"
                  value={form.expiry}
                  onChange={handleInputChange}
                  className="form-input"
                  placeholder="08/28"
                  maxLength={5}
                  disabled={isProcessing}
                />
                {errors.expiry && <span style={{ color: 'var(--accent-pink)', fontSize: '0.75rem', marginTop: '0.25rem', display: 'block' }}>{errors.expiry}</span>}
              </div>

              <div className="form-group">
                <label className="form-label">Security CVV</label>
                <input
                  type="password"
                  name="cvv"
                  value={form.cvv}
                  onChange={handleInputChange}
                  className="form-input"
                  placeholder="***"
                  maxLength={3}
                  disabled={isProcessing}
                />
                {errors.cvv && <span style={{ color: 'var(--accent-pink)', fontSize: '0.75rem', marginTop: '0.25rem', display: 'block' }}>{errors.cvv}</span>}
              </div>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              className="btn btn-primary"
              style={{ width: '100%', marginTop: '1.5rem', padding: '0.95rem 0', justifyContent: 'center' }}
              disabled={isProcessing}
            >
              {isProcessing ? (
                <>
                  <Loader2 size={18} className="animate-spin" style={{ animation: 'spin 1.5s linear infinite' }} />
                  <span>Authorizing Node Payment...</span>
                </>
              ) : (
                <span>Pay & Unlock Library - ${cartTotal}</span>
              )}
            </button>
          </form>

          {/* Secure disclaimer */}
          <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center', marginTop: '1.25rem', justifyContent: 'center', fontSize: '0.75rem', color: 'var(--text-secondary)' }}>
            <ShieldCheck size={14} className="neon-text-cyan" />
            <span>End-to-End SSL Simulated Encryption</span>
          </div>
        </div>

        {/* Right Column: Order Summary */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          <div className="glass-panel" style={{ padding: '1.5rem' }}>
            <h3 style={{ fontSize: '1rem', borderBottom: '1px solid var(--border-color)', paddingBottom: '0.75rem', marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <ShoppingBag size={16} />
              <span>Order Summary</span>
            </h3>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              {cart.map(item => (
                <div key={`${item.product.id}-${item.licenseType}`} style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem' }}>
                  <div>
                    <span style={{ fontWeight: '600', display: 'block' }}>{item.product.title}</span>
                    <span style={{ color: 'var(--text-secondary)', fontSize: '0.75rem', textTransform: 'capitalize' }}>
                      {item.licenseType} Sync License
                    </span>
                  </div>
                  <span className="neon-text-cyan" style={{ fontWeight: '700' }}>
                    ${item.price}
                  </span>
                </div>
              ))}
            </div>

            {/* Pricing Summary */}
            <div style={{
              borderTop: '1px solid var(--border-color)',
              marginTop: '1.5rem',
              paddingTop: '1rem',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center'
            }}>
              <span style={{ fontWeight: '600' }}>Total Cost</span>
              <span className="neon-text-cyan" style={{ fontSize: '1.4rem', fontWeight: '800' }}>
                ${cartTotal}
              </span>
            </div>
          </div>

          {/* Quick legal box */}
          <div className="glass-panel" style={{ padding: '1.25rem 1.5rem', background: 'rgba(157, 78, 221, 0.03)' }}>
            <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center', color: 'var(--accent-violet)', fontSize: '0.85rem', fontWeight: '600', marginBottom: '0.5rem' }}>
              <Sparkles size={14} /> Licensing Agreement Grant
            </div>
            <p style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', lineHeight: '1.5' }}>
              By completing checkout, you acquire non-exclusive rights to use these tracks and VJ loops under the selected licensing terms. A downloadable ZIP package containing broadcast-ready WAV and MP4 assets, along with synchronization certificates, will be unlocked immediately in your dashboard.
            </p>
          </div>
        </div>

      </div>
    </div>
  );
};

export default Checkout;
