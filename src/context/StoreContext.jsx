import React, { createContext, useState, useContext, useEffect } from 'react';

const StoreContext = createContext();

// Simulated Products Data
const initialProducts = [
  // --- AUDIO PLAYS ---
  {
    id: 'audio-cyberpunk-streets',
    type: 'audio',
    title: 'Cyberpunk Streets (Audio Play)',
    artist: 'DG Production',
    description: 'An immersive cinematic soundscape detailing a dystopian cyberpunk city street. Includes neon hums, hovercar flybys, holographic advertisements, and ambient street dialogues. Perfect for games, dramas, or backdrops.',
    category: 'Cyberpunk',
    pricePersonal: 19,
    priceCommercial: 49,
    priceStudio: 149,
    duration: 180, // in seconds (3 mins)
    tags: ['Sci-Fi', 'Ambient', 'Dystopian', 'FX'],
    // Synthesizer preset configuration for custom audio plays
    synthPreset: {
      type: 'synthwave',
      tempo: 90,
      bassFreq: 60,
      leadFreq: 220,
      arpeggiate: true
    }
  },
  {
    id: 'audio-neon-retro-odyssey',
    type: 'audio',
    title: 'Neon Retro Odyssey (DJ Set)',
    artist: 'DG Production',
    description: 'A pulsing, high-energy 80s inspired synthwave DJ set. Driving basslines, analog synthesizer arpeggios, and heavy gated drums. Features 4 distinct movement segments.',
    category: 'Retrowave',
    pricePersonal: 24,
    priceCommercial: 59,
    priceStudio: 179,
    duration: 320, // 5 mins 20s
    tags: ['Retro', 'Synthwave', 'Upbeat', 'Driving'],
    synthPreset: {
      type: 'retrowave',
      tempo: 115,
      bassFreq: 55,
      leadFreq: 330,
      arpeggiate: true
    }
  },
  {
    id: 'audio-stellar-drift',
    type: 'audio',
    title: 'Stellar Drift (Deep Space Ambient)',
    artist: 'DG Production',
    description: 'A deep space cinematic ambient track simulating cosmic weightlessness. Slow evolving synth pads, high pitch cosmic pings, and low resonant drone tones.',
    category: 'Ambient',
    pricePersonal: 15,
    priceCommercial: 39,
    priceStudio: 119,
    duration: 240, // 4 mins
    tags: ['Space', 'Cinematic', 'Drone', 'Relaxing'],
    synthPreset: {
      type: 'ambient',
      tempo: 60,
      bassFreq: 45,
      leadFreq: 440,
      arpeggiate: false
    }
  },
  {
    id: 'audio-glitch-hacker-hq',
    type: 'audio',
    title: 'Glitch Hacker HQ (Soundscape)',
    artist: 'DG Production',
    description: 'Mechanical click-clacks, scrolling digital streams, data corruption beeps, and modular synthesizer warbles. Captures the high-tech, low-life hacking vibe.',
    category: 'Cyberpunk',
    pricePersonal: 19,
    priceCommercial: 49,
    priceStudio: 149,
    duration: 150, // 2 mins 30s
    tags: ['Glitch', 'Industrial', 'FX', 'Tech'],
    synthPreset: {
      type: 'glitch',
      tempo: 130,
      bassFreq: 70,
      leadFreq: 660,
      arpeggiate: true
    }
  },

  // --- VIDEO GRAPHICS ---
  {
    id: 'video-neon-grid-tunnel',
    type: 'video',
    title: 'Neon Grid Tunnel (VJ Loop)',
    description: 'A 3D perspective wireframe grid tunnel that loops seamlessly. Highly customizable, interactive visual grid responsive to movement. Perfect for DJ backdrops, VJing, or live concert screens.',
    category: 'VJ Loops',
    pricePersonal: 29,
    priceCommercial: 69,
    priceStudio: 199,
    resolution: '4K (3840x2160)',
    fps: '60 fps',
    format: 'MP4 / ProRes 422',
    loopStyle: 'Seamless Loop',
    tags: ['VJ', '3D Grid', 'Neon', 'Sci-Fi'],
    canvasPreset: 'tunnel'
  },
  {
    id: 'video-audio-wave-matrix',
    type: 'video',
    title: 'Audio Wave Matrix (Motion Graphic)',
    description: 'A floating matrix of particles that form waves and respond to sound frequencies. Contains customizable particle count, neon color gradients, and turbulence speed sliders.',
    category: 'Motion Graphics',
    pricePersonal: 25,
    priceCommercial: 59,
    priceStudio: 169,
    resolution: '1080p (1920x1080)',
    fps: '60 fps',
    format: 'MP4 / After Effects Template',
    loopStyle: 'Audio-Reactive',
    tags: ['Particles', 'Wave', 'Audio-Reactive', 'Abstract'],
    canvasPreset: 'wave'
  },
  {
    id: 'video-nebula-supernova',
    type: 'video',
    title: 'Cosmic Nebula Supernova (VJ Loop)',
    description: 'A gorgeous, fluid-simulated space nebula overlay. Swirling clouds of colorful gases, solar winds, and solar flares. A perfect ambient loop for musical background graphics.',
    category: 'VJ Loops',
    pricePersonal: 35,
    priceCommercial: 79,
    priceStudio: 249,
    resolution: '4K (3840x2160)',
    fps: '30 fps',
    format: 'MP4 / MOV (Alpha channel included)',
    loopStyle: 'Seamless Loop',
    tags: ['Space', 'Nebula', 'Fluid', 'Abstract'],
    canvasPreset: 'nebula'
  },
  {
    id: 'video-hud-cyber-dashboard',
    type: 'video',
    title: 'Futuristic HUD Overlay (Templates)',
    description: 'Sci-fi UI cockpit element overlays. Features loading rings, data grids, rotating targeting cursors, and frequency analyzers. Complete with transparent backgrounds.',
    category: 'Motion Graphics',
    pricePersonal: 29,
    priceCommercial: 69,
    priceStudio: 199,
    resolution: '4K (3840x2160)',
    fps: '60 fps',
    format: 'MOV / PNG Sequence / After Effects Project',
    loopStyle: '10 Second Loops',
    tags: ['HUD', 'Overlay', 'Sci-Fi', 'UI Elements'],
    canvasPreset: 'tunnel' // falls back to tunnel grid overlay
  }
];

export const StoreProvider = ({ children }) => {
  // Products list
  const [products] = useState(initialProducts);

  // Cart state: array of { product, licenseType: 'personal'|'commercial'|'studio', price: number }
  const [cart, setCart] = useState(() => {
    const localCart = localStorage.getItem('dg_cart');
    return localCart ? JSON.parse(localCart) : [];
  });

  // User purchased library: array of products (to download)
  const [userLibrary, setUserLibrary] = useState(() => {
    const localLibrary = localStorage.getItem('dg_user_library');
    return localLibrary ? JSON.parse(localLibrary) : [];
  });

  // Virtual Routing
  const [currentPage, setCurrentPage] = useState('home');
  const [selectedProductId, setSelectedProductId] = useState(null);

  // Audio Playback
  const [currentTrack, setCurrentTrack] = useState(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [volume, setVolume] = useState(0.5);
  const [playbackTime, setPlaybackTime] = useState(0);

  // VJ Loop Live Customizer State (Global parameters affecting canvas previews)
  const [vjCustomizer, setVjCustomizer] = useState({
    speed: 1.0,
    color: '#00f2fe',
    color2: '#9d4edd',
    density: 12,
    scale: 1.0,
    audioReactive: true
  });

  // Save Cart to LocalStorage
  useEffect(() => {
    localStorage.setItem('dg_cart', JSON.stringify(cart));
  }, [cart]);

  // Save User Library to LocalStorage
  useEffect(() => {
    localStorage.setItem('dg_user_library', JSON.stringify(userLibrary));
  }, [userLibrary]);

  // Cart operations
  const addToCart = (product, licenseType = 'personal') => {
    // Check if product + license combination already exists
    const exists = cart.find(item => item.product.id === product.id && item.licenseType === licenseType);
    if (exists) return;

    let price = product.pricePersonal;
    if (licenseType === 'commercial') price = product.priceCommercial;
    if (licenseType === 'studio') price = product.priceStudio;

    setCart([...cart, { product, licenseType, price }]);
  };

  const removeFromCart = (productId, licenseType) => {
    setCart(cart.filter(item => !(item.product.id === productId && item.licenseType === licenseType)));
  };

  const updateCartItemLicense = (productId, oldLicense, newLicense) => {
    setCart(cart.map(item => {
      if (item.product.id === productId && item.licenseType === oldLicense) {
        let price = item.product.pricePersonal;
        if (newLicense === 'commercial') price = item.product.priceCommercial;
        if (newLicense === 'studio') price = item.product.priceStudio;
        return { ...item, licenseType: newLicense, price };
      }
      return item;
    }));
  };

  const clearCart = () => {
    setCart([]);
  };

  // Checkout simulation
  const checkout = () => {
    if (cart.length === 0) return;
    
    // Add purchased items to library (avoid duplicates)
    const newLibraryItems = [...userLibrary];
    cart.forEach(item => {
      const alreadyOwned = newLibraryItems.find(owned => owned.id === item.product.id);
      if (!alreadyOwned) {
        newLibraryItems.push({
          ...item.product,
          licenseTypePurchased: item.licenseType,
          purchaseDate: new Date().toLocaleDateString()
        });
      }
    });

    setUserLibrary(newLibraryItems);
    clearCart();
    setCurrentPage('dashboard');
  };

  // Virtual Routing
  const navigateTo = (page, productId = null) => {
    setCurrentPage(page);
    setSelectedProductId(productId);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Audio Playback
  const playTrack = (track) => {
    setCurrentTrack(track);
    setIsPlaying(true);
  };

  const pauseTrack = () => {
    setIsPlaying(false);
  };

  const togglePlayback = () => {
    setIsPlaying(!isPlaying);
  };

  // Helper calculation for total cart price
  const cartTotal = cart.reduce((total, item) => total + item.price, 0);

  return (
    <StoreContext.Provider value={{
      products,
      cart,
      userLibrary,
      currentPage,
      selectedProductId,
      currentTrack,
      isPlaying,
      volume,
      playbackTime,
      vjCustomizer,
      cartTotal,
      addToCart,
      removeFromCart,
      updateCartItemLicense,
      clearCart,
      checkout,
      navigateTo,
      playTrack,
      pauseTrack,
      togglePlayback,
      setVolume,
      setPlaybackTime,
      setIsPlaying,
      setVjCustomizer
    }}>
      {children}
    </StoreContext.Provider>
  );
};

export const useStore = () => useContext(StoreContext);
