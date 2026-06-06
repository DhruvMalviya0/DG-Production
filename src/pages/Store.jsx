import React, { useState } from 'react';
import { useStore } from '../context/StoreContext';
import { Search, Play, Pause, Disc, ArrowRight, Video, ShoppingCart, Sparkles, Filter } from 'lucide-react';
import VJCanvasPreview from '../components/VJCanvasPreview';

const Store = () => {
  const { products, currentTrack, isPlaying, playTrack, pauseTrack, addToCart, navigateTo } = useStore();
  
  const [searchQuery, setSearchQuery] = useState('');
  const [activeTab, setActiveTab] = useState('all'); // all, audio, video
  const [activeCategory, setActiveCategory] = useState('All');

  // Filter categories dynamically based on products
  const categories = ['All', ...new Set(products.map(p => p.category))];

  const filteredProducts = products.filter(product => {
    const matchesSearch = product.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          product.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          product.tags.some(t => t.toLowerCase().includes(searchQuery.toLowerCase()));
    
    const matchesTab = activeTab === 'all' || 
                       (activeTab === 'audio' && product.type === 'audio') || 
                       (activeTab === 'video' && product.type === 'video');

    const matchesCategory = activeCategory === 'All' || product.category === activeCategory;

    return matchesSearch && matchesTab && matchesCategory;
  });

  return (
    <div className="container" style={{ paddingTop: '2rem', minHeight: '100vh' }}>
      
      {/* Title Header */}
      <div style={{ marginBottom: '3rem', textAlign: 'center' }}>
        <h2 className="neon-text-cyan" style={{ fontSize: '2.5rem', fontWeight: '800', marginBottom: '0.5rem' }}>
          DG PRODUCTION ASSET STORE
        </h2>
        <p style={{ color: 'var(--text-secondary)', maxWidth: '600px', margin: '0 auto' }}>
          Select and license premium audio plays, soundscapes, VJ loops, and video graphic overlay templates. High-definition 4K loops and Web Audio integrated loops.
        </p>
      </div>

      {/* Filter and Search Bar */}
      <div className="glass-panel" style={{
        display: 'flex',
        flexWrap: 'wrap',
        gap: '1.5rem',
        padding: '1.25rem 2rem',
        borderRadius: '16px',
        marginBottom: '2.5rem',
        alignItems: 'center',
        justifyContent: 'space-between'
      }}>
        {/* Search */}
        <div style={{ position: 'relative', flexGrow: 1, maxWidth: '400px', minWidth: '240px' }}>
          <Search size={18} style={{
            position: 'absolute',
            left: '1rem',
            top: '50%',
            transform: 'translateY(-50%)',
            color: 'var(--text-muted)'
          }} />
          <input
            type="text"
            placeholder="Search audio, video loops, tag..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="form-input"
            style={{ paddingLeft: '2.75rem', width: '100%' }}
          />
        </div>

        {/* Tab Filter (All, Audio, Video) */}
        <div style={{ display: 'flex', background: 'rgba(5, 7, 12, 0.6)', border: '1px solid var(--border-color)', borderRadius: '12px', padding: '0.25rem' }}>
          {['all', 'audio', 'video'].map(tab => (
            <button
              key={tab}
              onClick={() => { setActiveTab(tab); setActiveCategory('All'); }}
              style={{
                padding: '0.5rem 1.25rem',
                fontSize: '0.85rem',
                fontWeight: '600',
                borderRadius: '8px',
                cursor: 'pointer',
                textTransform: 'uppercase',
                transition: 'all 0.2s',
                color: activeTab === tab ? 'var(--bg-primary)' : 'var(--text-secondary)',
                background: activeTab === tab ? 'var(--accent-cyan)' : 'transparent',
                boxShadow: activeTab === tab ? '0 0 10px var(--accent-cyan-glow)' : 'none'
              }}
            >
              {tab === 'all' ? 'All Assets' : tab === 'audio' ? 'Audio Plays' : 'Video Loops'}
            </button>
          ))}
        </div>

        {/* Sub-Category Filter Select */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <Filter size={14} style={{ color: 'var(--text-secondary)' }} />
          <select
            value={activeCategory}
            onChange={(e) => setActiveCategory(e.target.value)}
            style={{
              background: 'rgba(10, 13, 22, 0.8)',
              color: 'var(--text-primary)',
              border: '1px solid var(--border-color)',
              padding: '0.6rem 1.25rem',
              borderRadius: '12px',
              fontSize: '0.85rem',
              fontWeight: '600',
              cursor: 'pointer',
              outline: 'none'
            }}
          >
            {categories.map(cat => (
              <option key={cat} value={cat}>{cat} Genre</option>
            ))}
          </select>
        </div>
      </div>

      {/* Catalog Grid */}
      {filteredProducts.length === 0 ? (
        <div style={{ textAlign: 'center', padding: '4rem 0', color: 'var(--text-secondary)' }}>
          <p style={{ fontSize: '1.1rem' }}>No digital assets found matching your criteria.</p>
        </div>
      ) : (
        <div className="grid-responsive">
          {filteredProducts.map(product => {
            const isCurrentTrack = currentTrack?.id === product.id;
            const isCurrentPlaying = isCurrentTrack && isPlaying;

            return (
              <div 
                key={product.id}
                className="glass-panel"
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  height: '100%',
                  overflow: 'hidden',
                  position: 'relative'
                }}
              >
                {/* Media Preview Area */}
                <div style={{ position: 'relative', overflow: 'hidden', backgroundColor: '#07090e', flexShrink: 0 }}>
                  {product.type === 'video' ? (
                    // Live VJ Canvas Preview inside grid card!
                    <div style={{ cursor: 'pointer' }} onClick={() => navigateTo('product', product.id)}>
                      <VJCanvasPreview preset={product.canvasPreset} height={180} />
                      <div className="vj-badge" style={{
                        position: 'absolute',
                        top: '0.75rem',
                        right: '0.75rem',
                        background: 'rgba(157, 78, 221, 0.8)',
                        backdropFilter: 'blur(4px)',
                        padding: '0.2rem 0.5rem',
                        borderRadius: '4px',
                        fontSize: '0.65rem',
                        fontWeight: '700',
                        color: '#fff',
                        letterSpacing: '0.05em'
                      }}>
                        VJ LOOP
                      </div>
                    </div>
                  ) : (
                    // Audio card static thumbnail with play overlay
                    <div 
                      style={{ 
                        height: '180px', 
                        background: 'linear-gradient(135deg, rgba(7,9,14,0.9) 0%, rgba(0, 242, 254, 0.1) 100%)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        position: 'relative',
                        cursor: 'pointer'
                      }}
                      onClick={() => navigateTo('product', product.id)}
                    >
                      <div className="vj-badge" style={{
                        position: 'absolute',
                        top: '0.75rem',
                        right: '0.75rem',
                        background: 'rgba(0, 242, 254, 0.8)',
                        backdropFilter: 'blur(4px)',
                        padding: '0.2rem 0.5rem',
                        borderRadius: '4px',
                        fontSize: '0.65rem',
                        fontWeight: '700',
                        color: '#07090e',
                        letterSpacing: '0.05em'
                      }}>
                        AUDIO PLAY
                      </div>
                      
                      <div style={{
                        width: '64px',
                        height: '64px',
                        borderRadius: '50%',
                        background: 'rgba(255, 255, 255, 0.05)',
                        border: '1px solid rgba(255, 255, 255, 0.1)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        transition: 'all 0.3s'
                      }}
                      className="audio-play-circle"
                      onClick={(e) => {
                        e.stopPropagation();
                        if (isCurrentPlaying) {
                          pauseTrack();
                        } else {
                          playTrack(product);
                        }
                      }}
                      >
                        {isCurrentPlaying ? (
                          <Pause size={24} className="neon-text-cyan" fill="currentColor" />
                        ) : (
                          <Play size={24} className="neon-text-cyan" fill="currentColor" style={{ transform: 'translateX(2px)' }} />
                        )}
                      </div>
                    </div>
                  )}
                </div>

                {/* Info and Purchase */}
                <div style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', flexGrow: 1 }}>
                  {/* Category & Tags */}
                  <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '0.5rem', flexWrap: 'wrap' }}>
                    <span className={`tag ${product.type === 'audio' ? 'tag-cyan' : 'tag-violet'}`}>
                      {product.category}
                    </span>
                    {product.tags && product.tags.slice(0, 2).map(t => (
                      <span key={t} style={{ fontSize: '0.7rem', color: 'var(--text-secondary)' }}>#{t}</span>
                    ))}
                  </div>

                  {/* Title */}
                  <h3 
                    onClick={() => navigateTo('product', product.id)}
                    style={{ fontSize: '1.1rem', fontWeight: '700', marginBottom: '0.5rem', cursor: 'pointer', hover: { color: 'var(--accent-cyan)' } }}
                  >
                    {product.title}
                  </h3>

                  {/* Description */}
                  <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', lineHeight: '1.5', flexGrow: 1, marginBottom: '1.25rem' }}>
                    {product.description.length > 95 ? `${product.description.slice(0, 95)}...` : product.description}
                  </p>

                  {/* Specifications (Resolution / Duration) */}
                  <div style={{
                    background: 'rgba(255,255,255,0.02)',
                    border: '1px solid rgba(255,255,255,0.04)',
                    borderRadius: '8px',
                    padding: '0.5rem 0.75rem',
                    fontSize: '0.75rem',
                    color: 'var(--text-secondary)',
                    display: 'flex',
                    justifyContent: 'space-between',
                    marginBottom: '1.25rem'
                  }}>
                    {product.type === 'audio' ? (
                      <>
                        <span>Format: WAV / MP3</span>
                        <span style={{ fontWeight: '600' }}>Duration: {Math.floor(product.duration / 60)}:{(product.duration % 60) === 0 ? '00' : product.duration % 60}s</span>
                      </>
                    ) : (
                      <>
                        <span>Format: {product.format.split(' / ')[0]}</span>
                        <span style={{ fontWeight: '600' }}>Res: {product.resolution.split(' ')[0]}</span>
                      </>
                    )}
                  </div>

                  {/* Price & Cart Trigger */}
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <div>
                      <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', display: 'block', textTransform: 'uppercase' }}>License Starts At</span>
                      <span className="neon-text-cyan" style={{ fontSize: '1.3rem', fontWeight: '800' }}>
                        ${product.pricePersonal}
                      </span>
                    </div>

                    <div style={{ display: 'flex', gap: '0.5rem' }}>
                      <button 
                        onClick={() => navigateTo('product', product.id)}
                        className="btn btn-secondary"
                        style={{ padding: '0.5rem 0.75rem', borderRadius: '8px' }}
                      >
                        Details
                      </button>
                      
                      <button 
                        onClick={() => addToCart(product, 'personal')}
                        className="btn btn-primary"
                        style={{ padding: '0.5rem 0.75rem', borderRadius: '8px' }}
                        title="Add Personal License to Cart"
                      >
                        <ShoppingCart size={15} />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
      
      <style dangerouslySetInnerHTML={{__html: `
        .audio-play-circle:hover {
          transform: scale(1.1);
          background: rgba(0, 242, 254, 0.1) !important;
          border-color: var(--accent-cyan) !important;
          box-shadow: 0 0 15px var(--accent-cyan-glow);
        }
      `}} />
    </div>
  );
};

export default Store;
