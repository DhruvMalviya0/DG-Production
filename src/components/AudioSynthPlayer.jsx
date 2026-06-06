import React, { useEffect, useRef, useState } from 'react';
import { useStore } from '../context/StoreContext';
import { Play, Pause, SkipForward, SkipBack, Volume2, Sliders, Music, Check, Sparkles } from 'lucide-react';

const AudioSynthPlayer = () => {
  const {
    currentTrack,
    isPlaying,
    volume,
    playbackTime,
    products,
    playTrack,
    pauseTrack,
    togglePlayback,
    setVolume,
    setPlaybackTime,
    navigateTo
  } = useStore();

  const [showSynthPanel, setShowSynthPanel] = useState(false);
  const [bpm, setBpm] = useState(90);
  const [cutoff, setCutoff] = useState(1000);
  
  // Refs for Web Audio
  const audioCtxRef = useRef(null);
  const analyserRef = useRef(null);
  const synthIntervalRef = useRef(null);
  const visualizerCanvasRef = useRef(null);
  const visualizerAnimRef = useRef(null);
  const activeNodesRef = useRef([]);

  // Load BPM and other settings when track changes
  useEffect(() => {
    if (currentTrack?.synthPreset) {
      setBpm(currentTrack.synthPreset.tempo);
    }
  }, [currentTrack]);

  // Track progress timer simulation
  useEffect(() => {
    let timer;
    if (isPlaying && currentTrack) {
      timer = setInterval(() => {
        setPlaybackTime((prev) => {
          if (prev >= currentTrack.duration) {
            // Loop or stop
            handleSkip('forward');
            return 0;
          }
          return prev + 1;
        });
      }, 1000);
    }
    return () => clearInterval(timer);
  }, [isPlaying, currentTrack]);

  // Clean up Web Audio on unmount
  useEffect(() => {
    return () => {
      stopSynth();
      if (audioCtxRef.current) {
        audioCtxRef.current.close();
      }
    };
  }, []);

  // Web Audio Synth Controllers
  const initAudioContext = () => {
    if (!audioCtxRef.current) {
      const AudioContextClass = window.AudioContext || window.webkitAudioContext;
      audioCtxRef.current = new AudioContextClass();
      
      analyserRef.current = audioCtxRef.current.createAnalyser();
      analyserRef.current.fftSize = 256;
      analyserRef.current.connect(audioCtxRef.current.destination);
    }

    if (audioCtxRef.current.state === 'suspended') {
      audioCtxRef.current.resume();
    }
  };

  const playSynthNote = (freq, type, duration, gainVal = 0.1) => {
    const ctx = audioCtxRef.current;
    if (!ctx || ctx.state === 'suspended') return;

    const osc = ctx.createOscillator();
    const gainNode = ctx.createGain();
    const filter = ctx.createBiquadFilter();

    osc.type = type;
    osc.frequency.setValueAtTime(freq, ctx.currentTime);

    // Apply cutoff filter
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(cutoff, ctx.currentTime);
    filter.Q.setValueAtTime(1, ctx.currentTime);

    // Volume envelope
    gainNode.gain.setValueAtTime(0, ctx.currentTime);
    gainNode.gain.linearRampToValueAtTime(gainVal * volume, ctx.currentTime + 0.02);
    gainNode.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + duration);

    // Connect graph
    osc.connect(filter);
    filter.connect(gainNode);
    gainNode.connect(analyserRef.current);

    osc.start();
    osc.stop(ctx.currentTime + duration);

    // Keep reference to disconnect
    activeNodesRef.current.push({ osc, gainNode, filter });

    // Garbage collect active nodes list
    setTimeout(() => {
      activeNodesRef.current = activeNodesRef.current.filter(n => n.osc !== osc);
    }, duration * 1000 + 100);
  };

  const startSynth = () => {
    stopSynth();
    initAudioContext();

    const preset = currentTrack?.synthPreset || { type: 'synthwave', arpeggiate: true };
    let step = 0;

    // Pentatonic scale frequencies for retro melodies
    const scale = [220, 247, 294, 330, 392, 440, 494, 587]; // A Minor Pentatonic / C Major
    const bassScale = [55, 65, 73, 82]; // Low roots

    const stepTimeMs = (60 / bpm) * 1000 / 2; // Eighth notes

    synthIntervalRef.current = setInterval(() => {
      if (!isPlaying || !audioCtxRef.current) return;

      // 1. Play sub bass drone on step 0 and 4
      if (step % 4 === 0) {
        const bassFreq = bassScale[Math.floor(step / 4) % bassScale.length];
        playSynthNote(bassFreq, 'sawtooth', 1.0, 0.18);
        playSynthNote(bassFreq * 2, 'triangle', 0.8, 0.12);
      }

      // 2. Play lead melody/arpeggio
      if (preset.arpeggiate) {
        if (preset.type === 'ambient') {
          // Slow ambient floating chords
          if (step % 8 === 0) {
            const chordNotes = [scale[0], scale[2], scale[4]];
            chordNotes.forEach(note => playSynthNote(note, 'sine', 2.0, 0.05));
          }
        } else if (preset.type === 'glitch') {
          // Random erratic beats/bleeps
          if (Math.random() > 0.3) {
            const randomNote = scale[Math.floor(Math.random() * scale.length)] * 1.5;
            playSynthNote(randomNote, 'sine', 0.1, 0.08);
          }
        } else {
          // Standard arpeggiator (retro synthwave)
          const noteIndex = step % scale.length;
          const noteFreq = scale[noteIndex];
          playSynthNote(noteFreq, 'sawtooth', 0.25, 0.07);
          
          // Evolving filter sweep simulation
          setCutoff(400 + Math.sin(step * 0.15) * 800);
        }
      } else {
        // Simple chords / pads
        if (step % 8 === 0) {
          const roots = [110, 130, 146, 165];
          const root = roots[Math.floor(step / 8) % roots.length];
          playSynthNote(root, 'triangle', 2.5, 0.15);
          playSynthNote(root * 1.5, 'sine', 2.2, 0.1);
        }
      }

      step = (step + 1) % 16;
    }, stepTimeMs);

    // Launch Canvas Visualizer loop
    startVisualizer();
  };

  const stopSynth = () => {
    if (synthIntervalRef.current) {
      clearInterval(synthIntervalRef.current);
      synthIntervalRef.current = null;
    }
    // Fade out active nodes
    activeNodesRef.current.forEach(node => {
      try {
        node.gainNode.gain.cancelScheduledValues(audioCtxRef.current.currentTime);
        node.gainNode.gain.exponentialRampToValueAtTime(0.0001, audioCtxRef.current.currentTime + 0.1);
        node.osc.stop(audioCtxRef.current.currentTime + 0.15);
      } catch (e) {}
    });
    activeNodesRef.current = [];
    
    if (visualizerAnimRef.current) {
      cancelAnimationFrame(visualizerAnimRef.current);
    }
  };

  // Trigger synth whenever track or play/pause state changes
  useEffect(() => {
    if (isPlaying && currentTrack) {
      startSynth();
    } else {
      stopSynth();
    }
    return () => stopSynth();
  }, [isPlaying, currentTrack, volume]); // rebuild if volume changes to propagate gain values

  const startVisualizer = () => {
    const canvas = visualizerCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const analyser = analyserRef.current;
    if (!analyser) return;

    const bufferLength = analyser.frequencyBinCount;
    const dataArray = new Uint8Array(bufferLength);

    const draw = () => {
      visualizerAnimRef.current = requestAnimationFrame(draw);
      analyser.getByteFrequencyData(dataArray);

      const width = canvas.width;
      const height = canvas.height;
      ctx.clearRect(0, 0, width, height);

      // Draw glowing frequency bars
      const barWidth = (width / bufferLength) * 1.8;
      let barHeight;
      let x = 0;

      for (let i = 0; i < bufferLength; i++) {
        barHeight = (dataArray[i] / 255) * height * 0.95;

        // Custom pink-cyan gradient per bar
        const percent = i / bufferLength;
        ctx.fillStyle = `rgba(${Math.floor(percent * 255)}, 242, 254, ${0.3 + (barHeight / height) * 0.7})`;

        // Glow effects on active bands
        if (barHeight > height * 0.6) {
          ctx.shadowBlur = 10;
          ctx.shadowColor = '#00f2fe';
        } else {
          ctx.shadowBlur = 0;
        }

        ctx.fillRect(x, height - barHeight, barWidth - 1, barHeight);
        x += barWidth;
      }
    };

    draw();
  };

  if (!currentTrack) return null;

  const audioTracks = products.filter(p => p.type === 'audio');
  const currentIndex = audioTracks.findIndex(t => t.id === currentTrack.id);

  const handleSkip = (direction) => {
    if (audioTracks.length <= 1) return;
    let nextIndex = currentIndex;
    
    if (direction === 'forward') {
      nextIndex = (currentIndex + 1) % audioTracks.length;
    } else {
      nextIndex = (currentIndex - 1 + audioTracks.length) % audioTracks.length;
    }
    
    setPlaybackTime(0);
    playTrack(audioTracks[nextIndex]);
  };

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs < 10 ? '0' : ''}${secs}`;
  };

  return (
    <div className="fixed-player-wrapper" style={{
      position: 'fixed',
      bottom: '1.5rem',
      left: '1.5rem',
      right: '1.5rem',
      zIndex: 100,
      animation: 'float 6s ease-in-out infinite'
    }}>
      {/* Synth customizer sliding panel */}
      {showSynthPanel && (
        <div className="glass-panel" style={{
          position: 'absolute',
          bottom: '100%',
          right: '0',
          marginBottom: '1rem',
          width: '320px',
          padding: '1.5rem',
          zIndex: 101,
          borderBottomLeftRadius: '0',
          borderBottomRightRadius: '0',
          borderBottom: 'none',
          boxShadow: '0 -8px 32px rgba(0,0,0,0.5)'
        }}>
          <h4 className="neon-text-violet" style={{ fontSize: '1rem', marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <Sparkles size={16} /> Procedural Synth Controller
          </h4>
          
          <div className="form-group">
            <label className="form-label" style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span>Tempo (BPM)</span>
              <span className="neon-text-cyan">{bpm} BPM</span>
            </label>
            <input 
              type="range" 
              min="60" 
              max="160" 
              value={bpm} 
              onChange={(e) => setBpm(Number(e.target.value))} 
            />
          </div>

          <div className="form-group" style={{ marginBottom: '0.5rem' }}>
            <label className="form-label" style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span>Filter Cutoff</span>
              <span className="neon-text-cyan">{Math.floor(cutoff)} Hz</span>
            </label>
            <input 
              type="range" 
              min="150" 
              max="2500" 
              value={cutoff} 
              onChange={(e) => setCutoff(Number(e.target.value))} 
            />
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginTop: '1rem', fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
            <div style={{ width: '6px', height: '6px', borderRadius: '50%', backgroundColor: 'var(--accent-cyan)', animation: 'neonPulse 1s infinite' }} />
            <span>Generating 16-bit synth nodes locally</span>
          </div>
        </div>
      )}

      {/* Main player bar */}
      <div className="glass-panel" style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: '1rem 1.5rem',
        borderRadius: '16px',
        background: 'rgba(10, 13, 22, 0.9)',
        border: '1px solid rgba(255, 255, 255, 0.1)',
        boxShadow: '0 10px 40px rgba(0, 0, 0, 0.6), 0 0 30px rgba(0, 242, 254, 0.1)',
        backdropFilter: 'blur(20px)',
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: '1rem'
      }}>
        {/* Left Side: Track Details */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', minWidth: '220px', flex: '1 1 auto' }}>
          <div style={{ 
            width: '48px', 
            height: '48px', 
            borderRadius: '8px', 
            background: 'linear-gradient(135deg, var(--accent-cyan) 0%, var(--accent-violet) 100%)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            boxShadow: '0 0 10px rgba(0, 242, 254, 0.3)',
            animation: isPlaying ? 'spin 10s linear infinite' : 'none'
          }}>
            <Music size={20} color="#07090e" />
          </div>
          <div>
            <h4 style={{ fontSize: '0.95rem', fontWeight: '600', color: '#fff', cursor: 'pointer' }} onClick={() => navigateTo('product', currentTrack.id)}>
              {currentTrack.title}
            </h4>
            <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>{currentTrack.artist}</p>
          </div>
        </div>

        {/* Center: Playback Controls & Progress bar */}
        <div style={{ 
          display: 'flex', 
          flexDirection: 'column', 
          alignItems: 'center', 
          gap: '0.35rem', 
          flex: '2 1 auto', 
          minWidth: '280px',
          maxWidth: '550px' 
        }}>
          {/* Controls */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '1.25rem' }}>
            <button 
              onClick={() => handleSkip('backward')} 
              style={{ color: 'var(--text-secondary)', cursor: 'pointer', transition: 'color 0.2s' }}
              className="player-control-btn"
            >
              <SkipBack size={18} />
            </button>
            <button 
              onClick={togglePlayback} 
              style={{ 
                width: '38px', 
                height: '38px', 
                borderRadius: '50%', 
                background: '#fff', 
                color: '#000', 
                display: 'flex', 
                alignItems: 'center', 
                justifyContent: 'center', 
                cursor: 'pointer',
                transition: 'transform 0.2s, box-shadow 0.2s',
                boxShadow: '0 0 10px rgba(255,255,255,0.4)'
              }}
              className="player-play-btn"
            >
              {isPlaying ? <Pause size={18} fill="#000" /> : <Play size={18} fill="#000" style={{ transform: 'translateX(1px)' }} />}
            </button>
            <button 
              onClick={() => handleSkip('forward')} 
              style={{ color: 'var(--text-secondary)', cursor: 'pointer', transition: 'color 0.2s' }}
              className="player-control-btn"
            >
              <SkipForward size={18} />
            </button>
          </div>

          {/* Seek Bar */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', width: '100%', fontSize: '0.75rem', color: 'var(--text-secondary)' }}>
            <span>{formatTime(playbackTime)}</span>
            <div style={{ position: 'relative', flexGrow: 1, height: '4px', background: 'rgba(255,255,255,0.1)', borderRadius: '2px', cursor: 'pointer' }}
                 onClick={(e) => {
                   const rect = e.currentTarget.getBoundingClientRect();
                   const pct = (e.clientX - rect.left) / rect.width;
                   setPlaybackTime(pct * currentTrack.duration);
                 }}>
              <div style={{ 
                width: `${(playbackTime / currentTrack.duration) * 100}%`, 
                height: '100%', 
                background: 'linear-gradient(90deg, var(--accent-cyan), var(--accent-violet))', 
                borderRadius: '2px',
                boxShadow: '0 0 8px var(--accent-cyan)'
              }} />
            </div>
            <span>{formatTime(currentTrack.duration)}</span>
          </div>
        </div>

        {/* Right Side: Visualizer, Volume & Synth Toggle */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '1.25rem', minWidth: '220px', flex: '1 1 auto', justifyContent: 'flex-end' }}>
          {/* Micro Analyser Waveform */}
          <canvas 
            ref={visualizerCanvasRef} 
            width={90} 
            height={32} 
            style={{ 
              backgroundColor: 'rgba(0,0,0,0.2)', 
              borderRadius: '4px', 
              border: '1px solid rgba(255,255,255,0.05)',
              opacity: isPlaying ? 1 : 0.4,
              transition: 'opacity 0.3s'
            }} 
          />

          {/* Synth Panel Toggle */}
          <button 
            onClick={() => setShowSynthPanel(!showSynthPanel)} 
            style={{ 
              color: showSynthPanel ? 'var(--accent-cyan)' : 'var(--text-secondary)', 
              cursor: 'pointer',
              textShadow: showSynthPanel ? '0 0 8px var(--accent-cyan)' : 'none',
              transition: 'color 0.2s'
            }}
            title="Adjust Synthesizer"
          >
            <Sliders size={18} />
          </button>

          {/* Volume control */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', width: '90px' }}>
            <Volume2 size={16} style={{ color: 'var(--text-secondary)' }} />
            <input 
              type="range" 
              min="0" 
              max="1" 
              step="0.05" 
              value={volume} 
              onChange={(e) => setVolume(parseFloat(e.target.value))} 
              style={{ height: '4px' }}
            />
          </div>
        </div>
      </div>

      <style dangerouslySetInnerHTML={{__html: `
        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        .player-control-btn:hover {
          color: #fff !important;
        }
        .player-play-btn:hover {
          transform: scale(1.08);
          box-shadow: 0 0 15px rgba(255,255,255,0.6) !important;
        }
      `}} />
    </div>
  );
};

export default AudioSynthPlayer;
