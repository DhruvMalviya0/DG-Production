import React from 'react';
import { useStore } from '../context/StoreContext';
import { Disc, HelpCircle, Mail, ShieldAlert } from 'lucide-react';

const Footer = () => {
  const { navigateTo } = useStore();

  return (
    <footer style={{
      background: 'rgba(5, 7, 12, 0.95)',
      borderTop: '1px solid var(--border-color)',
      padding: '4rem 0 3rem 0',
      marginTop: '5rem',
      position: 'relative',
      zIndex: 10
    }}>
      <div className="container" style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
        gap: '3rem',
        marginBottom: '3rem'
      }}>
        {/* About */}
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontWeight: '800', fontSize: '1.2rem', marginBottom: '1rem' }}>
            <Disc className="neon-text-cyan" size={20} style={{ animation: 'spin 12s linear infinite' }} />
            <span>DG <span className="neon-text-cyan">PRODUCTION</span></span>
          </div>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem', lineHeight: '1.6' }}>
            Premium digital asset studio delivering next-generation spatial music audio plays, performance DJ sets, and responsive, looping 4K motion graphics templates for creators, streams, and media houses.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h4 style={{ fontSize: '0.9rem', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '1.25rem', color: '#fff' }}>
            Explore Store
          </h4>
          <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.75rem', fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
            <li><a href="#" onClick={(e) => { e.preventDefault(); navigateTo('store'); }} style={{ hover: { color: '#fff' } }}>Audio Catalog</a></li>
            <li><a href="#" onClick={(e) => { e.preventDefault(); navigateTo('store'); }} style={{ hover: { color: '#fff' } }}>Video VJ Loops</a></li>
            <li><a href="#" onClick={(e) => { e.preventDefault(); navigateTo('dashboard'); }} style={{ hover: { color: '#fff' } }}>Downloads Dashboard</a></li>
            <li><a href="#" onClick={(e) => { e.preventDefault(); navigateTo('home'); }} style={{ hover: { color: '#fff' } }}>Licensing Overview</a></li>
          </ul>
        </div>

        {/* Licensing Tier info */}
        <div>
          <h4 style={{ fontSize: '0.9rem', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '1.25rem', color: '#fff' }}>
            Licensing Guarantee
          </h4>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem', lineHeight: '1.6', marginBottom: '0.5rem' }}>
            All DG Production items come with full royalty clearance. Choose <strong>Commercial</strong> for stream overlays/YouTube monetization, or <strong>Studio</strong> for broadcasting and television syncs.
          </p>
        </div>

        {/* Contact */}
        <div>
          <h4 style={{ fontSize: '0.9rem', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '1.25rem', color: '#fff' }}>
            Connect
          </h4>
          <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.75rem', fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
            <li style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <Mail size={14} /> support@dgproduction.mock
            </li>
            <li style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <HelpCircle size={14} /> Help Center / Documentation
            </li>
            <li style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <ShieldAlert size={14} /> DMCA & Copyright Policies
            </li>
          </ul>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="container" style={{
        borderTop: '1px solid rgba(255, 255, 255, 0.05)',
        paddingTop: '2rem',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        flexWrap: 'wrap',
        gap: '1rem',
        fontSize: '0.8rem',
        color: 'var(--text-muted)'
      }}>
        <span>&copy; {new Date().getFullYear()} DG Production Studio. All rights reserved.</span>
        <div style={{ display: 'flex', gap: '1.5rem' }}>
          <a href="#" style={{ hover: { color: '#fff' } }}>Terms of Service</a>
          <a href="#" style={{ hover: { color: '#fff' } }}>Privacy Policy</a>
          <a href="https://github.com/DhruvMalviya0/DG-Production" target="_blank" style={{ display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-github"><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"/><path d="M9 18c-4.51 2-5-2-7-2"/></svg>
            <span>Repository</span>
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
