import React, { useState } from 'react';
import { useStore } from '../context/StoreContext';
import { Play, Pause, FileDown, ShieldAlert, Sparkles, BookOpen, Clock, Music, Video, ExternalLink, HelpCircle } from 'lucide-react';
import VJCanvasPreview from '../components/VJCanvasPreview';

const Dashboard = () => {
  const { userLibrary, currentTrack, isPlaying, playTrack, pauseTrack, navigateTo } = useStore();

  const [downloadProgress, setDownloadProgress] = useState({}); // { itemId: progressPercent }
  const [activePreviewLoop, setActivePreviewLoop] = useState(null); // video loop object to render large preview

  const triggerDownload = (item) => {
    if (downloadProgress[item.id] !== undefined) return;

    // Start simulated download progress ticker
    setDownloadProgress(prev => ({ ...prev, [item.id]: 0 }));
    
    let current = 0;
    const interval = setInterval(() => {
      current += 10;
      setDownloadProgress(prev => ({ ...prev, [item.id]: current }));
      
      if (current >= 100) {
        clearInterval(interval);
        
        // Trigger actual browser mock download
        const element = document.createElement("a");
        const licenseText = `===========================================================
DG PRODUCTION DIGITAL LICENSE & SYNC CERTIFICATE
===========================================================
Licensed To      : DG Store Customer
Purchased Date   : ${item.purchaseDate || new Date().toLocaleDateString()}
Asset Reference  : ${item.title}
Asset ID         : ${item.id}
License Type     : ${item.licenseTypePurchased?.toUpperCase() || 'PERSONAL'}
Clearance Key    : DG-SYNC-${Math.random().toString(36).substr(2, 9).toUpperCase()}

DG Production hereby grants the licensee non-exclusive rights 
to synchronize the specified audio-visual track under the 
terms of the selected license tier.

For questions, contact sync@dgproduction.mock
===========================================================`;

        const file = new Blob([licenseText], { type: 'text/plain' });
        element.href = URL.createObjectURL(file);
        element.download = `DG_Production_${item.id}_Package.txt`;
        document.body.appendChild(element);
        element.click();
        document.body.removeChild(element);

        // Remove progress bar after a delay
        setTimeout(() => {
          setDownloadProgress(prev => {
            const copy = { ...prev };
            delete copy[item.id];
            return copy;
          });
        }, 2000);
      }
    }, 200);
  };

  return (
    <div className="container" style={{ paddingTop: '2.5rem', minHeight: '100vh' }}>
      
      {/* Title */}
      <div style={{ marginBottom: '3rem' }}>
        <span className="tag tag-violet" style={{ marginBottom: '1rem' }}>User Library</span>
        <h2 style={{ fontSize: '2.2rem', fontWeight: '800', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <span>Your Unlocked Assets</span>
        </h2>
        <p style={{ color: 'var(--text-secondary)', marginTop: '0.25rem' }}>
          Access your high-definition WAV stems, 4K loops, and custom sync certificates.
        </p>
      </div>

      {/* Grid of purchased assets */}
      {userLibrary.length === 0 ? (
        <div className="glass-panel" style={{ textAlign: 'center', padding: '5rem 2rem' }}>
          <ShieldAlert size={48} className="neon-text-violet" style={{ margin: '0 auto 1.5rem auto', opacity: 0.5 }} />
          <h3 style={{ fontSize: '1.25rem', marginBottom: '0.5rem' }}>No digital products owned yet</h3>
          <p style={{ color: 'var(--text-secondary)', maxWidth: '400px', margin: '0 auto 2rem auto', fontSize: '0.9rem' }}>
            Check out our catalog of immersive sound dramas, cinematic soundscapes, and customizable VJ motion templates to start.
          </p>
          <button onClick={() => navigateTo('store')} className="btn btn-primary">
            Explore Store Catalog
          </button>
        </div>
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '2rem' }}>
          {userLibrary.map(item => {
            const isCurrentTrack = currentTrack?.id === item.id;
            const isCurrentPlaying = isCurrentTrack && isPlaying;
            const progress = downloadProgress[item.id];

            return (
              <div 
                key={item.id} 
                className="glass-panel" 
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  overflow: 'hidden',
                  background: 'rgba(12, 16, 26, 0.6)',
                  border: '1px solid rgba(157, 78, 221, 0.15)'
                }}
              >
                {/* Visual Thumbnail */}
                <div style={{ position: 'relative', height: '140px', backgroundColor: '#07090e', overflow: 'hidden' }}>
                  {item.type === 'video' ? (
                    // Micro canvas preview in library card
                    <VJCanvasPreview preset={item.canvasPreset} height={140} />
                  ) : (
                    // Audio card graphic
                    <div style={{
                      height: '100%',
                      background: 'linear-gradient(135deg, rgba(7,9,14,0.95) 0%, rgba(157, 78, 221, 0.1) 100%)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center'
                    }}>
                      <Music size={32} className="neon-text-cyan" />
                    </div>
                  )}
                  
                  {/* Badge */}
                  <span style={{
                    position: 'absolute',
                    top: '0.75rem',
                    right: '0.75rem',
                    background: 'rgba(7, 9, 14, 0.85)',
                    border: '1px solid rgba(255,255,255,0.08)',
                    borderRadius: '4px',
                    fontSize: '0.65rem',
                    fontWeight: '700',
                    padding: '0.2rem 0.5rem',
                    textTransform: 'uppercase',
                    letterSpacing: '0.05em'
                  }}>
                    {item.licenseTypePurchased} sync
                  </span>
                </div>

                {/* Information content */}
                <div style={{ padding: '1.25rem', display: 'flex', flexDirection: 'column', flexGrow: 1 }}>
                  <h4 style={{ fontSize: '1rem', fontWeight: '700', marginBottom: '0.5rem' }}>{item.title}</h4>
                  
                  {/* Metadata labels */}
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem', fontSize: '0.75rem', color: 'var(--text-secondary)', marginBottom: '1.25rem' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
                      <Clock size={12} />
                      <span>Licensed: {item.purchaseDate}</span>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
                      <BookOpen size={12} />
                      <span>Specs: {item.type === 'audio' ? '24-bit WAV Audio' : `${item.resolution} Loop`}</span>
                    </div>
                  </div>

                  {/* Actions */}
                  <div style={{ marginTop: 'auto', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                    
                    {/* Play / Live preview trigger */}
                    {item.type === 'audio' ? (
                      <button 
                        onClick={() => {
                          if (isCurrentPlaying) {
                            pauseTrack();
                          } else {
                            playTrack(item);
                          }
                        }}
                        className={`btn ${isCurrentPlaying ? 'btn-secondary' : 'btn-cyan'}`}
                        style={{ fontSize: '0.75rem', padding: '0.5rem 0', justifyContent: 'center' }}
                      >
                        {isCurrentPlaying ? <Pause size={14} fill="currentColor" /> : <Play size={14} fill="currentColor" />}
                        <span>{isCurrentPlaying ? 'Pause Playback' : 'Play in Monitor'}</span>
                      </button>
                    ) : (
                      <button 
                        onClick={() => setActivePreviewLoop(activePreviewLoop?.id === item.id ? null : item)}
                        className={`btn ${activePreviewLoop?.id === item.id ? 'btn-secondary' : 'btn-violet'}`}
                        style={{ fontSize: '0.75rem', padding: '0.5rem 0', justifyContent: 'center' }}
                      >
                        <span>{activePreviewLoop?.id === item.id ? 'Close Monitor' : 'Maximize VJ Monitor'}</span>
                      </button>
                    )}

                    {/* Download Package */}
                    <button 
                      onClick={() => triggerDownload(item)}
                      className="btn btn-secondary"
                      style={{ fontSize: '0.75rem', padding: '0.5rem 0', justifyContent: 'center', position: 'relative', overflow: 'hidden' }}
                      disabled={progress !== undefined}
                    >
                      {progress !== undefined ? (
                        <>
                          {/* Progress Overlay bar */}
                          <div style={{
                            position: 'absolute',
                            left: 0,
                            top: 0,
                            bottom: 0,
                            width: `${progress}%`,
                            background: 'rgba(0, 242, 254, 0.12)',
                            transition: 'width 0.2s',
                            zIndex: 1
                          }} />
                          <span style={{ position: 'relative', zIndex: 2, display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
                            {progress === 100 ? 'Unlocked!' : `Downloading ${progress}%`}
                          </span>
                        </>
                      ) : (
                        <>
                          <FileDown size={14} />
                          <span>Download Asset Package</span>
                        </>
                      )}
                    </button>

                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Large Monitor Preview Panel for active video loops */}
      {activePreviewLoop && (
        <div className="glass-panel" style={{
          marginTop: '3rem',
          padding: '2rem',
          background: 'rgba(10, 13, 22, 0.95)',
          border: '1px solid var(--accent-violet)',
          boxShadow: '0 0 30px rgba(157, 78, 221, 0.15)'
        }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
            <div>
              <span className="tag tag-violet" style={{ fontSize: '0.7rem' }}>VJ LOOP MONITOR</span>
              <h3 style={{ fontSize: '1.25rem', marginTop: '0.25rem' }}>{activePreviewLoop.title}</h3>
            </div>
            <button 
              onClick={() => setActivePreviewLoop(null)} 
              className="btn btn-secondary" 
              style={{ fontSize: '0.75rem', padding: '0.4rem 1rem' }}
            >
              Close Monitor
            </button>
          </div>

          <VJCanvasPreview preset={activePreviewLoop.canvasPreset} height={380} />
          
          <div style={{ display: 'flex', gap: '1rem', marginTop: '1.5rem', fontSize: '0.8rem', color: 'var(--text-secondary)', alignItems: 'center' }}>
            <Sparkles size={14} className="neon-text-violet" />
            <span>This VJ Loop is fully sync-licensed under {activePreviewLoop.licenseTypePurchased?.toUpperCase()} options. Use the canvas controls above to customize.</span>
          </div>
        </div>
      )}

      {/* Quick guide box */}
      <div className="glass-panel" style={{
        marginTop: '3rem',
        padding: '1.5rem',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        flexWrap: 'wrap',
        gap: '1rem'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <div style={{ width: '40px', height: '40px', borderRadius: '50%', background: 'rgba(255,255,255,0.02)', display: 'flex', alignItems: 'center', justifyItems: 'center', justifyContent: 'center' }}>
            <HelpCircle size={18} style={{ color: 'var(--text-secondary)' }} />
          </div>
          <div>
            <h4 style={{ fontSize: '0.9rem', fontWeight: '600' }}>Need sync support or stem outputs?</h4>
            <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Get in touch with our studio sync department for customized stems.</p>
          </div>
        </div>
        <button 
          onClick={() => window.open('mailto:sync@dgproduction.mock')}
          className="btn btn-secondary" 
          style={{ fontSize: '0.75rem', padding: '0.5rem 1.25rem' }}
        >
          <span>Contact Studio Sync</span>
          <ExternalLink size={12} />
        </button>
      </div>

    </div>
  );
};

export default Dashboard;
