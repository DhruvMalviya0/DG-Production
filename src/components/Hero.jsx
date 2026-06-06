import React, { useRef, useEffect } from 'react';
import { useStore } from '../context/StoreContext';
import { Play, Sparkles, Video, Disc, ArrowRight } from 'lucide-react';

const Hero = () => {
  const { navigateTo, products, playTrack } = useStore();
  const canvasRef = useRef(null);

  // Animate a custom particle gravity orb in the background of the hero
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    let animationFrameId;
    let width = (canvas.width = canvas.offsetWidth);
    let height = (canvas.height = canvas.offsetHeight);

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = canvas.offsetWidth;
      height = canvas.height = canvas.offsetHeight;
    };
    window.addEventListener('resize', handleResize);

    const particles = [];
    // Spawn 40 ambient particles orbiting center
    for (let i = 0; i < 40; i++) {
      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        r: 1 + Math.random() * 3,
        angle: Math.random() * Math.PI * 2,
        speed: 0.2 + Math.random() * 0.5,
        radius: 100 + Math.random() * 200,
        color: i % 2 === 0 ? 'rgba(0, 242, 254, 0.15)' : 'rgba(157, 78, 221, 0.15)'
      });
    }

    let time = 0;
    const render = () => {
      ctx.clearRect(0, 0, width, height);
      time += 0.002;

      particles.forEach((p) => {
        p.angle += p.speed * 0.01;
        const centerX = width * 0.75; // float on the right side
        const centerY = height / 2;

        const x = centerX + Math.cos(p.angle) * p.radius;
        const y = centerY + Math.sin(p.angle * 1.5) * (p.radius * 0.6);

        ctx.beginPath();
        ctx.arc(x, y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.shadowBlur = 8;
        ctx.shadowColor = p.color;
        ctx.fill();

        // Draw connections
        particles.forEach((p2) => {
          const dx = x - p2.x;
          const dy = y - p2.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 100) {
            ctx.beginPath();
            ctx.moveTo(x, y);
            ctx.lineTo(p2.x, p2.y);
            ctx.strokeStyle = `rgba(0, 242, 254, ${0.03 * (1 - dist / 100)})`;
            ctx.lineWidth = 0.5;
            ctx.stroke();
          }
        });

        p.x = x;
        p.y = y;
      });

      // Draw large ambient light glow
      const centerX = width * 0.75;
      const centerY = height / 2;
      const grad = ctx.createRadialGradient(centerX, centerY, 0, centerX, centerY, 300);
      grad.addColorStop(0, 'rgba(157, 78, 221, 0.08)');
      grad.addColorStop(0.5, 'rgba(0, 242, 254, 0.03)');
      grad.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(centerX, centerY, 300, 0, Math.PI * 2);
      ctx.fill();

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  const startDemo = () => {
    // Play the first audio track as a demo
    const firstTrack = products.find(p => p.type === 'audio');
    if (firstTrack) {
      playTrack(firstTrack);
    }
  };

  return (
    <section style={{
      position: 'relative',
      minHeight: '80vh',
      display: 'flex',
      alignItems: 'center',
      padding: '4rem 0',
      overflow: 'hidden'
    }}>
      {/* Moving Neon Grid Background */}
      <div className="neon-grid-bg" />

      {/* Floating Canvas Particles */}
      <canvas 
        ref={canvasRef} 
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
          pointerEvents: 'none',
          zIndex: 1
        }} 
      />

      <div className="container" style={{ position: 'relative', zIndex: 2, width: '100%' }}>
        <div style={{ maxWidth: '650px' }}>
          {/* Tagline Badge */}
          <div className="tag tag-cyan" style={{ marginBottom: '1.5rem', display: 'inline-flex', alignItems: 'center', gap: '0.5rem' }}>
            <Sparkles size={12} /> Next-Gen Audio-Visual assets
          </div>

          {/* Headline */}
          <h1 style={{
            fontSize: 'clamp(2.5rem, 5vw, 4.5rem)',
            fontWeight: '900',
            lineHeight: '1.1',
            letterSpacing: '-0.03em',
            marginBottom: '1.5rem'
          }}>
            Cinematic Audio Plays & <br />
            <span className="neon-text-cyan" style={{
              background: 'linear-gradient(135deg, var(--accent-cyan) 0%, var(--accent-pink) 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent'
            }}>
              Responsive VJ loops
            </span>
          </h1>

          {/* Subtext */}
          <p style={{
            fontSize: '1.1rem',
            color: 'var(--text-secondary)',
            lineHeight: '1.6',
            marginBottom: '2.5rem'
          }}>
            DG Production delivers royalty-cleared audio dramas, synth soundscapes, and customizable, looping video graphics templates designed to elevate live stages, gaming streams, and cinematic projects.
          </p>

          {/* Call to Actions */}
          <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', marginBottom: '4rem' }}>
            <button 
              onClick={() => navigateTo('store')} 
              className="btn btn-primary"
              style={{ padding: '0.85rem 2rem' }}
            >
              <span>Explore Assets</span>
              <ArrowRight size={16} />
            </button>
            <button 
              onClick={startDemo} 
              className="btn btn-secondary"
              style={{ padding: '0.85rem 2rem' }}
            >
              <Play size={16} fill="currentColor" />
              <span>Play Demo Synth</span>
            </button>
          </div>

          {/* Features Grid */}
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(3, 1fr)',
            gap: '1.5rem',
            borderTop: '1px solid var(--border-color)',
            paddingTop: '2rem'
          }}>
            <div>
              <h4 className="neon-text-cyan" style={{ fontSize: '1.5rem', fontWeight: '800' }}>4K HDR</h4>
              <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', marginTop: '0.25rem' }}>Seamless Loops & Overlays</p>
            </div>
            <div>
              <h4 className="neon-text-violet" style={{ fontSize: '1.5rem', fontWeight: '800' }}>Zero Lag</h4>
              <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', marginTop: '0.25rem' }}>Synthesized Playback</p>
            </div>
            <div>
              <h4 className="neon-text-pink" style={{ fontSize: '1.5rem', fontWeight: '800' }}>100% Clear</h4>
              <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', marginTop: '0.25rem' }}>Royalty-Free Sync Licenses</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
