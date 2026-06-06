import React, { useState, useEffect } from 'react';
import { useStore } from '../context/StoreContext';
import { ArrowLeft, Play, Pause, Shield, Check, Info, Sparkles, Sliders, Cpu, FileDown, Heart } from 'lucide-react';
import VJCanvasPreview from '../components/VJCanvasPreview';

const ProductDetails = ({ onCartToggle }) => {
  const { 
    products, 
    selectedProductId, 
    currentTrack, 
    isPlaying, 
    playTrack, 
    pauseTrack, 
    addToCart, 
    navigateTo, 
    vjCustomizer, 
    setVjCustomizer 
  } = useStore();

  const product = products.find(p => p.id === selectedProductId);

  // Default state for license type selected
  const [selectedLicense, setSelectedLicense] = useState('personal');
  const [isFavorite, setIsFavorite] = useState(false);

  // Local copy of VJ customizer parameters for this specific page preview (to not pollute global context if desired)
  const [localCustomizer, setLocalCustomizer] = useState({
    speed: 1.0,
    color: '#00f2fe',
    color2: '#9d4edd',
    density: 12,
    scale: 1.0,
    audioReactive: true
  });

  // Sync global and local VJ customizer if page loaded
  useEffect(() => {
    if (product && product.type === 'video') {
      setLocalCustomizer({
        speed: vjCustomizer.speed,
        color: vjCustomizer.color,
        color2: vjCustomizer.color2,
        density: vjCustomizer.density,
        scale: vjCustomizer.scale,
        audioReactive: vjCustomizer.audioReactive
      });
    }
  }, [product, selectedProductId]);

  // Propagate local customizer changes to global context so persistent players react
  const handleCustomizerChange = (key, value) => {
    const updated = { ...localCustomizer, [key]: value };
    setLocalCustomizer(updated);
    setVjCustomizer(updated);
  };

  if (!product) {
    return (
      <div className="container" style={{ paddingTop: '5rem', textAlign: 'center', minHeight: '80vh' }}>
        <h3>Product not found</h3>
        <button onClick={() => navigateTo('store')} className="btn btn-secondary" style={{ marginTop: '1rem' }}>
          <ArrowLeft size={16} /> Back to Catalog
        </button>
      </div>
    );
  }

  const isCurrentTrack = currentTrack?.id === product.id;
  const isCurrentPlaying = isCurrentTrack && isPlaying;

  const handlePlayToggle = () => {
    if (product.type !== 'audio') return;
    if (isCurrentPlaying) {
      pauseTrack();
    } else {
      playTrack(product);
    }
  };

  const handleAddToCart = () => {
    addToCart(product, selectedLicense);
    if (onCartToggle) onCartToggle(); // Open cart drawer to show added item
  };

  // Pricing configuration for selected license
  let currentPrice = product.pricePersonal;
  if (selectedLicense === 'commercial') currentPrice = product.priceCommercial;
  if (selectedLicense === 'studio') currentPrice = product.priceStudio;

  return (
    <div className="container" style={{ paddingTop: '2.5rem', minHeight: '120vh' }}>
      
      {/* Back to Store Link */}
      <button 
        onClick={() => navigateTo('store')} 
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: '0.5rem',
          color: 'var(--text-secondary)',
          fontWeight: '600',
          fontSize: '0.85rem',
          textTransform: 'uppercase',
          marginBottom: '2rem',
          cursor: 'pointer',
          transition: 'color 0.2s'
        }}
        onMouseEnter={(e) => e.currentTarget.style.color = '#fff'}
        onMouseLeave={(e) => e.currentTarget.style.color = 'var(--text-secondary)'}
      >
        <ArrowLeft size={16} />
        <span>Back to Catalog</span>
      </button>

      {/* Main product wrapper */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
        gap: '3rem',
        alignItems: 'start'
      }}>
        
        {/* Left Column: Interactive Previews */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          
          <div className="glass-panel" style={{ padding: '0.5rem', overflow: 'hidden', background: '#0a0d16' }}>
            {product.type === 'video' ? (
              // Live Customizable VJ Canvas
              <VJCanvasPreview preset={product.canvasPreset} height={340} inlineCustomizer={localCustomizer} />
            ) : (
              // Glowing Audio Turntable Wave visual
              <div style={{
                height: '340px',
                background: 'radial-gradient(circle, rgba(13,17,28,0.9) 0%, rgba(5,7,12,0.98) 100%)',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                position: 'relative'
              }}>
                {/* Vinyl Record Visual */}
                <div style={{
                  width: '200px',
                  height: '200px',
                  borderRadius: '50%',
                  background: 'repeating-radial-gradient(circle, #0e111a, #0e111a 3px, #1a2030 5px, #1a2030 7px)',
                  border: '4px solid #111',
                  boxShadow: isCurrentPlaying ? '0 0 30px rgba(0, 242, 254, 0.2), 0 0 10px rgba(157, 78, 221, 0.15)' : 'none',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  animation: isCurrentPlaying ? 'spin 6s linear infinite' : 'none',
                  transition: 'box-shadow 0.5s'
                }}>
                  {/* Central Label */}
                  <div style={{
                    width: '60px',
                    height: '60px',
                    borderRadius: '50%',
                    background: 'linear-gradient(135deg, var(--accent-cyan) 0%, var(--accent-violet) 100%)',
                    border: '3px solid #07090e',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center'
                  }}>
                    <Disc size={22} color="#07090e" />
                  </div>
                </div>

                {/* Inline Wave overlay text */}
                <div style={{ marginTop: '1.5rem', textAlign: 'center' }}>
                  <button 
                    onClick={handlePlayToggle}
                    className="btn btn-cyan"
                    style={{ padding: '0.6rem 1.5rem', borderRadius: '20px', fontSize: '0.8rem' }}
                  >
                    {isCurrentPlaying ? (
                      <>
                        <Pause size={14} fill="currentColor" />
                        <span>Pause Sample</span>
                      </>
                    ) : (
                      <>
                        <Play size={14} fill="currentColor" />
                        <span>Play Synth Preview</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Sandbox controls for customizer */}
          <div className="glass-panel" style={{ padding: '1.5rem' }}>
            <h4 style={{
              fontFamily: 'var(--font-title)',
              fontSize: '0.95rem',
              display: 'flex',
              alignItems: 'center',
              gap: '0.5rem',
              marginBottom: '1.25rem'
            }}>
              <Sliders className="neon-text-cyan" size={16} />
              <span>Interactive Asset Customizer Sandbox</span>
            </h4>

            {product.type === 'video' ? (
              // VJ Loop Controls
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                <div className="form-group" style={{ marginBottom: 0 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem', marginBottom: '0.25rem' }}>
                    <span>Vector Speed</span>
                    <span className="neon-text-cyan">{localCustomizer.speed.toFixed(1)}x</span>
                  </div>
                  <input 
                    type="range" 
                    min="0.1" 
                    max="2.5" 
                    step="0.1"
                    value={localCustomizer.speed} 
                    onChange={(e) => handleCustomizerChange('speed', parseFloat(e.target.value))} 
                  />
                </div>

                <div className="form-group" style={{ marginBottom: 0 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem', marginBottom: '0.25rem' }}>
                    <span>Grid Density</span>
                    <span className="neon-text-cyan">{Math.floor(localCustomizer.density)}</span>
                  </div>
                  <input 
                    type="range" 
                    min="5" 
                    max="25" 
                    step="1"
                    value={localCustomizer.density} 
                    onChange={(e) => handleCustomizerChange('density', parseInt(e.target.value))} 
                  />
                </div>

                <div className="form-group" style={{ marginBottom: 0 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem', marginBottom: '0.25rem' }}>
                    <span>Accent Core Color</span>
                    <input 
                      type="color" 
                      value={localCustomizer.color} 
                      onChange={(e) => handleCustomizerChange('color', e.target.value)}
                      style={{ border: 'none', background: 'none', width: '22px', height: '22px', cursor: 'pointer' }}
                    />
                  </div>
                </div>

                <div className="form-group" style={{ marginBottom: 0 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem', marginBottom: '0.25rem' }}>
                    <span>Ambient Glow Color</span>
                    <input 
                      type="color" 
                      value={localCustomizer.color2} 
                      onChange={(e) => handleCustomizerChange('color2', e.target.value)}
                      style={{ border: 'none', background: 'none', width: '22px', height: '22px', cursor: 'pointer' }}
                    />
                  </div>
                </div>

                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', fontSize: '0.8rem', marginTop: '0.5rem' }}>
                  <span>Audio-Reactive Movement Pulse</span>
                  <input 
                    type="checkbox" 
                    checked={localCustomizer.audioReactive} 
                    onChange={(e) => handleCustomizerChange('audioReactive', e.target.checked)}
                    style={{ width: '16px', height: '16px', cursor: 'pointer', accentColor: 'var(--accent-cyan)' }}
                  />
                </div>
              </div>
            ) : (
              // Audio Synth Loop controllers (only visible when playing)
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
                <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center', marginBottom: '0.5rem' }}>
                  <Cpu size={14} className="neon-text-violet" />
                  <span style={{ fontWeight: '600', color: '#fff' }}>Synthwave Modulator Modules</span>
                </div>
                <p style={{ fontSize: '0.75rem', lineHeight: '1.4' }}>
                  {isCurrentPlaying 
                    ? "Adjust the Synthesizer using the floating dashboard in the bottom audio player to tweak cutoff filters, resonance frequencies, and BPM in real-time."
                    : "Activate 'Play Synth Preview' above to power up the Web Audio oscillator nodes. You will be able to shape and sweep frequencies dynamically!"
                  }
                </p>
                {isCurrentPlaying && (
                  <button 
                    onClick={() => {
                      // Trigger click simulation or toggle player synth panel
                      const event = new CustomEvent('toggleSynthPanel');
                      window.dispatchEvent(event);
                    }}
                    className="btn btn-secondary" 
                    style={{ fontSize: '0.75rem', padding: '0.4rem 1rem', width: 'fit-content', marginTop: '0.5rem' }}
                  >
                    Open Modulator Controls
                  </button>
                )}
              </div>
            )}
          </div>
        </div>

        {/* Right Column: Descriptions & Licensing Selector */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
          
          {/* Headline details */}
          <div>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '0.75rem' }}>
              <span className={`tag ${product.type === 'audio' ? 'tag-cyan' : 'tag-violet'}`} style={{ fontSize: '0.8rem' }}>
                {product.category} Asset
              </span>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <button 
                  onClick={() => setIsFavorite(!isFavorite)}
                  style={{ color: isFavorite ? 'var(--accent-pink)' : 'var(--text-muted)', cursor: 'pointer', transition: 'color 0.2s' }}
                >
                  <Heart size={18} fill={isFavorite ? 'currentColor' : 'none'} />
                </button>
              </div>
            </div>
            
            <h2 style={{ fontSize: '2rem', fontWeight: '800', marginBottom: '0.5rem' }}>{product.title}</h2>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.8rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
              Studio Reference ID: {product.id} &bull; Created by {product.artist || 'DG Production'}
            </p>
          </div>

          {/* Description */}
          <div style={{ fontSize: '0.95rem', color: 'var(--text-secondary)', lineHeight: '1.6' }}>
            <p>{product.description}</p>
          </div>

          {/* Specifications */}
          <div className="glass-panel" style={{ padding: '1.25rem 1.5rem', background: 'rgba(255,255,255,0.01)' }}>
            <h4 style={{ fontSize: '0.85rem', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '0.75rem', color: '#fff' }}>
              Technical Specifications
            </h4>
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(2, 1fr)',
              gap: '1rem',
              fontSize: '0.8rem'
            }}>
              {product.type === 'video' ? (
                <>
                  <div><span style={{ color: 'var(--text-muted)' }}>Resolution:</span> <span style={{ color: 'var(--text-secondary)' }}>{product.resolution}</span></div>
                  <div><span style={{ color: 'var(--text-muted)' }}>Format:</span> <span style={{ color: 'var(--text-secondary)' }}>{product.format}</span></div>
                  <div><span style={{ color: 'var(--text-muted)' }}>FPS Rate:</span> <span style={{ color: 'var(--text-secondary)' }}>{product.fps}</span></div>
                  <div><span style={{ color: 'var(--text-muted)' }}>Loop Style:</span> <span style={{ color: 'var(--text-secondary)' }}>{product.loopStyle}</span></div>
                </>
              ) : (
                <>
                  <div><span style={{ color: 'var(--text-muted)' }}>Format:</span> <span style={{ color: 'var(--text-secondary)' }}>24-bit WAV / 320kbps MP3</span></div>
                  <div><span style={{ color: 'var(--text-muted)' }}>Length:</span> <span style={{ color: 'var(--text-secondary)' }}>{Math.floor(product.duration / 60)}:{(product.duration % 60) === 0 ? '00' : product.duration % 60} minutes</span></div>
                  <div><span style={{ color: 'var(--text-muted)' }}>Channels:</span> <span style={{ color: 'var(--text-secondary)' }}>Stereo Spatial Audio</span></div>
                  <div><span style={{ color: 'var(--text-muted)' }}>BPM Tempo:</span> <span style={{ color: 'var(--text-secondary)' }}>{product.synthPreset.tempo} BPM</span></div>
                </>
              )}
            </div>
          </div>

          {/* Licensing Tier Picker */}
          <div>
            <h4 style={{ fontSize: '0.9rem', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <Shield size={16} className="neon-text-violet" />
              <span>Select Synchronization License</span>
            </h4>

            <div style={{
              display: 'flex',
              flexDirection: 'column',
              gap: '0.75rem'
            }}>
              {/* Personal Card */}
              <div 
                onClick={() => setSelectedLicense('personal')}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  padding: '1rem 1.25rem',
                  borderRadius: '12px',
                  border: selectedLicense === 'personal' ? '1px solid var(--accent-cyan)' : '1px solid var(--border-color)',
                  background: selectedLicense === 'personal' ? 'rgba(0, 242, 254, 0.04)' : 'rgba(255,255,255,0.01)',
                  cursor: 'pointer',
                  transition: 'all 0.2s'
                }}
              >
                <div>
                  <h5 style={{ fontSize: '0.9rem', fontWeight: '600' }}>Personal Sync</h5>
                  <p style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', marginTop: '0.15rem' }}>Indie film, stream overlays (non-commercial), personal use</p>
                </div>
                <div style={{ textAlign: 'right', display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                  <span className="neon-text-cyan" style={{ fontWeight: '800', fontSize: '1.1rem' }}>${product.pricePersonal}</span>
                  <div style={{ width: '16px', height: '16px', borderRadius: '50%', border: '1px solid var(--border-color)', display: 'flex', alignItems: 'center', justifyContent: 'center', background: selectedLicense === 'personal' ? 'var(--accent-cyan)' : 'transparent' }}>
                    {selectedLicense === 'personal' && <Check size={10} color="#07090e" />}
                  </div>
                </div>
              </div>

              {/* Commercial Card */}
              <div 
                onClick={() => setSelectedLicense('commercial')}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  padding: '1rem 1.25rem',
                  borderRadius: '12px',
                  border: selectedLicense === 'commercial' ? '1px solid var(--accent-cyan)' : '1px solid var(--border-color)',
                  background: selectedLicense === 'commercial' ? 'rgba(0, 242, 254, 0.04)' : 'rgba(255,255,255,0.01)',
                  cursor: 'pointer',
                  transition: 'all 0.2s'
                }}
              >
                <div>
                  <h5 style={{ fontSize: '0.9rem', fontWeight: '600' }}>Commercial Sync</h5>
                  <p style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', marginTop: '0.15rem' }}>Monetized streams, Youtube, podcasts, advertisements</p>
                </div>
                <div style={{ textAlign: 'right', display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                  <span className="neon-text-cyan" style={{ fontWeight: '800', fontSize: '1.1rem' }}>${product.priceCommercial}</span>
                  <div style={{ width: '16px', height: '16px', borderRadius: '50%', border: '1px solid var(--border-color)', display: 'flex', alignItems: 'center', justifyContent: 'center', background: selectedLicense === 'commercial' ? 'var(--accent-cyan)' : 'transparent' }}>
                    {selectedLicense === 'commercial' && <Check size={10} color="#07090e" />}
                  </div>
                </div>
              </div>

              {/* Studio Broadcast Card */}
              <div 
                onClick={() => setSelectedLicense('studio')}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  padding: '1rem 1.25rem',
                  borderRadius: '12px',
                  border: selectedLicense === 'studio' ? '1px solid var(--accent-cyan)' : '1px solid var(--border-color)',
                  background: selectedLicense === 'studio' ? 'rgba(0, 242, 254, 0.04)' : 'rgba(255,255,255,0.01)',
                  cursor: 'pointer',
                  transition: 'all 0.2s'
                }}
              >
                <div>
                  <h5 style={{ fontSize: '0.9rem', fontWeight: '600' }}>Studio & Broadcast</h5>
                  <p style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', marginTop: '0.15rem' }}>Broadcast television, theatrical sync, enterprise scale</p>
                </div>
                <div style={{ textAlign: 'right', display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                  <span className="neon-text-cyan" style={{ fontWeight: '800', fontSize: '1.1rem' }}>${product.priceStudio}</span>
                  <div style={{ width: '16px', height: '16px', borderRadius: '50%', border: '1px solid var(--border-color)', display: 'flex', alignItems: 'center', justifyContent: 'center', background: selectedLicense === 'studio' ? 'var(--accent-cyan)' : 'transparent' }}>
                    {selectedLicense === 'studio' && <Check size={10} color="#07090e" />}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Action Trigger */}
          <div style={{ display: 'flex', gap: '1rem', marginTop: '1rem' }}>
            <button 
              onClick={handleAddToCart}
              className="btn btn-primary"
              style={{ flexGrow: 1, padding: '0.95rem 0', justifyContent: 'center' }}
            >
              <span>Add License to Cart - ${currentPrice}</span>
            </button>
          </div>

          {/* Quick legal assurance */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.75rem', color: 'var(--text-muted)' }}>
            <Info size={14} />
            <span>Digital delivery is instant after payment. Complete copyright release certificates included.</span>
          </div>

        </div>

      </div>
    </div>
  );
};

export default ProductDetails;
