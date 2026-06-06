import React, { useRef, useEffect } from 'react';
import { useStore } from '../context/StoreContext';

const VJCanvasPreview = ({ preset, height = 300, inlineCustomizer = null }) => {
  const canvasRef = useRef(null);
  const { vjCustomizer, isPlaying } = useStore();

  // Determine which customizer config to use (override or global)
  const config = inlineCustomizer || vjCustomizer;
  const { speed, color, color2, density, scale, audioReactive } = config;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    let animationFrameId;
    let time = 0;

    // Handle high DPI screens
    const resizeCanvas = () => {
      const rect = canvas.getBoundingClientRect();
      canvas.width = rect.width * window.devicePixelRatio;
      canvas.height = rect.height * window.devicePixelRatio;
      ctx.scale(window.devicePixelRatio, window.devicePixelRatio);
    };

    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    // Track particle arrays for nebula/waves to keep them persistent
    const particles = [];
    const maxParticles = 60 + density * 5;

    // Initialize particles
    for (let i = 0; i < 200; i++) {
      particles.push({
        x: Math.random() * 400 - 200,
        y: Math.random() * 400 - 200,
        z: Math.random() * 400,
        color: Math.random() > 0.5 ? color : color2,
        speed: 0.5 + Math.random() * 1.5,
        size: 1 + Math.random() * 3,
        angle: Math.random() * Math.PI * 2,
        dist: 50 + Math.random() * 150,
        rotSpeed: 0.005 + Math.random() * 0.015
      });
    }

    const render = () => {
      const width = canvas.width / window.devicePixelRatio;
      const heightVal = canvas.height / window.devicePixelRatio;

      // Clear with dark alpha to get motion blur trails
      ctx.fillStyle = `rgba(7, 9, 14, ${preset === 'nebula' ? '0.15' : '0.25'})`;
      ctx.fillRect(0, 0, width, heightVal);

      // Audio reactive amplitude boost
      let audioBoost = 1.0;
      if (audioReactive && isPlaying) {
        // Create an organic pulse on beat
        audioBoost = 1.0 + Math.sin(time * 0.15) * 0.3 * scale;
      }

      time += speed * 0.05 * audioBoost;

      ctx.save();
      // Center coordinates
      ctx.translate(width / 2, heightVal / 2);

      if (preset === 'tunnel') {
        // --- PRESET 1: NEON CYBER TUNNEL ---
        ctx.strokeStyle = color;
        ctx.lineWidth = 1;
        ctx.shadowBlur = 10;
        ctx.shadowColor = color;

        const ringsCount = Math.floor(density);
        const rotationAngle = time * 0.1;

        // Draw radial grid lines from center to outer border
        const segments = 12;
        ctx.beginPath();
        for (let i = 0; i < segments; i++) {
          const angle = (i / segments) * Math.PI * 2 + rotationAngle;
          const outerR = Math.max(width, heightVal);
          ctx.moveTo(0, 0);
          ctx.lineTo(Math.cos(angle) * outerR, Math.sin(angle) * outerR);
        }
        ctx.strokeStyle = `${color}15`; // Faint radial lines
        ctx.stroke();

        // Draw rings
        for (let i = 0; i < ringsCount; i++) {
          // Circular ring that scales outward
          const progress = ((i / ringsCount) + (time * 0.15) % (1 / ringsCount)) % 1;
          const r = progress * Math.max(width, heightVal) * 0.8 * scale;
          
          if (r <= 5) continue;

          ctx.beginPath();
          // Draw octagon instead of circle for cyber grid feel
          const points = 8;
          ctx.shadowColor = i % 2 === 0 ? color : color2;
          ctx.strokeStyle = i % 2 === 0 ? `${color}dd` : `${color2}dd`;
          ctx.lineWidth = 1 + progress * 2;

          for (let p = 0; p <= points; p++) {
            const angle = (p / points) * Math.PI * 2 + (rotationAngle * (i % 2 === 0 ? 1 : -1) * (0.2 + progress));
            const x = Math.cos(angle) * r;
            const y = Math.sin(angle) * r;
            if (p === 0) ctx.moveTo(x, y);
            else ctx.lineTo(x, y);
          }
          ctx.closePath();
          ctx.stroke();
        }

      } else if (preset === 'wave') {
        // --- PRESET 2: AUDIO WAVE MATRIX ---
        ctx.shadowBlur = 8;
        const waveCount = 5;
        const waveDensity = Math.floor(density) * 6;

        for (let w = 0; w < waveCount; w++) {
          ctx.beginPath();
          const waveColor = w % 2 === 0 ? color : color2;
          ctx.strokeStyle = waveColor;
          ctx.shadowColor = waveColor;
          ctx.lineWidth = 1.5;

          const yOffset = (w - (waveCount - 1) / 2) * 25 * scale;
          const amp = (20 + Math.sin(time + w) * 15) * audioBoost * scale;

          for (let i = 0; i <= waveDensity; i++) {
            const xPercent = i / waveDensity;
            const x = (xPercent - 0.5) * (width * 0.9);
            const frequency = 4 + w;
            const phase = time + w * 0.8;
            const y = yOffset + Math.sin(xPercent * Math.PI * frequency + phase) * amp;

            if (i === 0) ctx.moveTo(x, y);
            else ctx.lineTo(x, y);

            // Draw glowing node particles on top
            if (i % 3 === 0) {
              ctx.save();
              ctx.fillStyle = '#ffffff';
              ctx.beginPath();
              ctx.arc(x, y, 2, 0, Math.PI * 2);
              ctx.fill();
              ctx.restore();
            }
          }
          ctx.stroke();
        }

      } else if (preset === 'nebula') {
        // --- PRESET 3: COSMIC NEBULA ---
        ctx.globalCompositeOperation = 'screen';
        const numNebulaParticles = Math.min(particles.length, maxParticles * 2);

        for (let i = 0; i < numNebulaParticles; i++) {
          const p = particles[i];

          // Rotate around center
          p.angle += p.rotSpeed * speed * audioBoost;
          const currentDist = p.dist * scale * audioBoost;
          
          const x = Math.cos(p.angle) * currentDist;
          const y = Math.sin(p.angle) * currentDist;

          // Draw soft glowing particle
          const gradientIndex = i % 3;
          let particleColor = color;
          if (gradientIndex === 1) particleColor = color2;
          if (gradientIndex === 2) particleColor = '#ff007f'; // Add hot pink highlight

          const size = p.size * (1 + Math.sin(time * 0.2 + i) * 0.2) * (1.5 * audioBoost);

          // Render soft gradient circle
          const grad = ctx.createRadialGradient(x, y, 0, x, y, size * 6);
          grad.addColorStop(0, `${particleColor}99`);
          grad.addColorStop(0.3, `${particleColor}33`);
          grad.addColorStop(1, 'rgba(0, 0, 0, 0)');

          ctx.fillStyle = grad;
          ctx.beginPath();
          ctx.arc(x, y, size * 6, 0, Math.PI * 2);
          ctx.fill();
        }

        // Draw central core
        const coreGrad = ctx.createRadialGradient(0, 0, 0, 0, 0, 30 * audioBoost);
        coreGrad.addColorStop(0, '#ffffff');
        coreGrad.addColorStop(0.2, `${color}bb`);
        coreGrad.addColorStop(0.6, `${color2}33`);
        coreGrad.addColorStop(1, 'rgba(0,0,0,0)');
        ctx.fillStyle = coreGrad;
        ctx.beginPath();
        ctx.arc(0, 0, 30 * audioBoost, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.restore();
      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', resizeCanvas);
    };
  }, [preset, speed, color, color2, density, scale, audioReactive, isPlaying]);

  return (
    <div style={{ position: 'relative', width: '100%', height: `${height}px`, overflow: 'hidden', borderRadius: '12px' }}>
      <canvas
        ref={canvasRef}
        style={{
          display: 'block',
          width: '100%',
          height: '100%',
          backgroundColor: '#07090e'
        }}
      />
    </div>
  );
};

export default VJCanvasPreview;
