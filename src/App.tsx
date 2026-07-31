import React, { useState, useEffect, useRef, useCallback } from 'react';
import { motion } from 'motion/react';
import bgImage from './assets/images/blue_crumpled_bg_1785386163980.jpg';

interface Particle {
  id: number;
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  rotation: number;
  vRot: number;
  opacity: number;
  life: number;
  maxLife: number;
  type: 'heart' | 'star' | 'four-star' | 'sparkle' | 'ring' | 'web' | 'flower';
  color: string;
}

const BLUE_PALETTE = [
  '#7dd3fc', // sky-300
  '#38bdf8', // sky-400
  '#60a5fa', // blue-400
  '#93c5fd', // blue-300
  '#bfdbfe', // blue-200
  '#e0f2fe', // sky-100
  '#a5f3fc', // cyan-200
  '#ffffff', // white glow
];

export default function App() {
  const [mousePos, setMousePos] = useState<{ x: number; y: number } | null>(null);
  const [particles, setParticles] = useState<Particle[]>([]);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [menuPopup, setMenuPopup] = useState<'gallery' | 'notes' | null>(null);
  const lastSpawnPos = useRef<{ x: number; y: number } | null>(null);

  const ensureAudioPlaying = () => {
    if (audioRef.current) {
      if (audioRef.current.paused) {
        audioRef.current.play().then(() => {
          setIsPlaying(true);
        }).catch(err => {
          console.log('Audio playback error on arrow click:', err);
        });
      } else {
        setIsPlaying(true);
      }
    }
  };

  const handlePrevPage = (e: React.MouseEvent) => {
    e.stopPropagation();
    setMenuPopup(null);
    setCurrentPage(prev => (prev > 1 ? prev - 1 : 10));
    ensureAudioPlaying();
  };

  const handleNextPage = (e: React.MouseEvent) => {
    e.stopPropagation();
    setMenuPopup(null);
    setCurrentPage(prev => (prev < 10 ? prev + 1 : 1));
    ensureAudioPlaying();
  };
  const particleIdCounter = useRef(0);
  const isMouseDown = useRef(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const discRef = useRef<HTMLButtonElement | null>(null);
  const frameRef = useRef<HTMLDivElement | null>(null);
  const heartRef = useRef<HTMLDivElement | null>(null);
  const flowerRef = useRef<HTMLDivElement | null>(null);
  const webloveRef = useRef<HTMLDivElement | null>(null);

  // Weblove release spider web particles handler
  const handleWebloveHover = () => {
    if (webloveRef.current) {
      const rect = webloveRef.current.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;
      const count = 5;
      const WEB_PALETTE = ['#ffffff', '#e0f2fe', '#bae6fd', '#7dd3fc', '#cbd5e1'];
      const newItems: Particle[] = [];
      for (let i = 0; i < count; i++) {
        const p = spawnParticle(
          centerX + (Math.random() - 0.5) * 20,
          centerY + (Math.random() - 0.5) * 20
        );
        p.type = 'web';
        p.color = WEB_PALETTE[Math.floor(Math.random() * WEB_PALETTE.length)];
        p.vy = -1.2 - Math.random() * 1.5;
        p.vx = (Math.random() - 0.5) * 2.0;
        p.size = 14 + Math.random() * 8;
        newItems.push(p);
      }
      setParticles(prev => [...prev.slice(-60), ...newItems]);
    }
  };

  const handleWebloveClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (webloveRef.current) {
      const rect = webloveRef.current.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;
      const count = 18;
      const WEB_PALETTE = ['#ffffff', '#e0f2fe', '#bae6fd', '#7dd3fc', '#cbd5e1'];
      const burst: Particle[] = [];
      for (let i = 0; i < count; i++) {
        const p = spawnParticle(centerX, centerY, true);
        p.type = Math.random() > 0.25 ? 'web' : (Math.random() > 0.5 ? 'sparkle' : 'four-star');
        p.color = WEB_PALETTE[Math.floor(Math.random() * WEB_PALETTE.length)];
        p.size = 16 + Math.random() * 10;
        burst.push(p);
      }
      setParticles(prev => [...prev.slice(-50), ...burst]);
    }
  };

  // Heart release pink & red hearts handler
  const handleHeartHover = () => {
    if (heartRef.current) {
      const rect = heartRef.current.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;
      const count = 4;
      const RED_PINK_PALETTE = ['#ef4444', '#f87171', '#f472b6', '#ec4899', '#f43f5e', '#ffffff'];
      const newHearts: Particle[] = [];
      for (let i = 0; i < count; i++) {
        const p = spawnParticle(
          centerX + (Math.random() - 0.5) * 16,
          centerY + (Math.random() - 0.5) * 16
        );
        p.type = 'heart';
        p.color = RED_PINK_PALETTE[Math.floor(Math.random() * RED_PINK_PALETTE.length)];
        p.vy = -1.2 - Math.random() * 1.5;
        p.vx = (Math.random() - 0.5) * 2.0;
        p.size = 12 + Math.random() * 8;
        newHearts.push(p);
      }
      setParticles(prev => [...prev.slice(-60), ...newHearts]);
    }
  };

  const handleHeartClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (heartRef.current) {
      const rect = heartRef.current.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;
      const count = 16;
      const RED_PINK_PALETTE = ['#ef4444', '#f87171', '#f472b6', '#ec4899', '#f43f5e', '#ffffff'];
      const burst: Particle[] = [];
      for (let i = 0; i < count; i++) {
        const p = spawnParticle(centerX, centerY, true);
        p.type = 'heart';
        p.color = RED_PINK_PALETTE[Math.floor(Math.random() * RED_PINK_PALETTE.length)];
        p.size = 14 + Math.random() * 10;
        burst.push(p);
      }
      setParticles(prev => [...prev.slice(-50), ...burst]);
    }
  };

  // Blue flower release flowers handler
  const handleFlowerHover = () => {
    if (flowerRef.current) {
      const rect = flowerRef.current.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;
      const count = 5;
      const FLOWER_PALETTE = ['#93c5fd', '#bfdbfe', '#60a5fa', '#38bdf8', '#ffffff', '#e0f2fe', '#a5f3fc'];
      const newItems: Particle[] = [];
      for (let i = 0; i < count; i++) {
        const p = spawnParticle(
          centerX + (Math.random() - 0.5) * 24,
          centerY + (Math.random() - 0.5) * 24
        );
        p.type = Math.random() > 0.3 ? 'flower' : 'star';
        p.color = FLOWER_PALETTE[Math.floor(Math.random() * FLOWER_PALETTE.length)];
        p.vy = -1.2 - Math.random() * 1.5;
        p.vx = (Math.random() - 0.5) * 2.0;
        p.size = 13 + Math.random() * 8;
        newItems.push(p);
      }
      setParticles(prev => [...prev.slice(-60), ...newItems]);
    }
  };

  const handleFlowerClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (flowerRef.current) {
      const rect = flowerRef.current.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;
      const count = 18;
      const FLOWER_PALETTE = ['#93c5fd', '#bfdbfe', '#60a5fa', '#38bdf8', '#ffffff', '#e0f2fe', '#a5f3fc'];
      const burst: Particle[] = [];
      for (let i = 0; i < count; i++) {
        const p = spawnParticle(centerX, centerY, true);
        p.type = Math.random() > 0.25 ? 'flower' : (Math.random() > 0.5 ? 'four-star' : 'star');
        p.color = FLOWER_PALETTE[Math.floor(Math.random() * FLOWER_PALETTE.length)];
        p.size = 15 + Math.random() * 10;
        burst.push(p);
      }
      setParticles(prev => [...prev.slice(-50), ...burst]);
    }
  };

  // Spawn particle helper
  const spawnParticle = useCallback((x: number, y: number, isBurst = false) => {
    const types: Particle['type'][] = ['heart', 'star', 'four-star', 'sparkle', 'ring', 'web'];
    const type = types[Math.floor(Math.random() * types.length)];
    const color = BLUE_PALETTE[Math.floor(Math.random() * BLUE_PALETTE.length)];
    
    const angle = isBurst ? Math.random() * Math.PI * 2 : (Math.random() * Math.PI * 2);
    const speed = isBurst ? 1.5 + Math.random() * 3.5 : 0.4 + Math.random() * 1.2;

    const newParticle: Particle = {
      id: particleIdCounter.current++,
      x,
      y,
      vx: Math.cos(angle) * speed + (Math.random() - 0.5) * 0.5,
      vy: Math.sin(angle) * speed - 0.4, // slight upward float
      size: isBurst ? 12 + Math.random() * 14 : 10 + Math.random() * 12,
      rotation: Math.random() * 360,
      vRot: (Math.random() - 0.5) * 6,
      opacity: 1,
      life: 0,
      maxLife: isBurst ? 35 + Math.random() * 25 : 25 + Math.random() * 20,
      type,
      color,
    };

    return newParticle;
  }, []);

  // Frame particle emitter (pops hearts and stars frequently)
  useEffect(() => {
    const interval = setInterval(() => {
      if (frameRef.current) {
        const rect = frameRef.current.getBoundingClientRect();
        // Pick a random edge point around the frame
        const edge = Math.floor(Math.random() * 4);
        let x = rect.left;
        let y = rect.top;

        if (edge === 0) {
          x = rect.left + Math.random() * rect.width;
          y = rect.top + Math.random() * 12;
        } else if (edge === 1) {
          x = rect.right - Math.random() * 12;
          y = rect.top + Math.random() * rect.height;
        } else if (edge === 2) {
          x = rect.left + Math.random() * rect.width;
          y = rect.bottom - Math.random() * 12;
        } else {
          x = rect.left + Math.random() * 12;
          y = rect.top + Math.random() * rect.height;
        }

        const count = Math.random() > 0.4 ? 2 : 1;
        const newItems: Particle[] = [];
        for (let i = 0; i < count; i++) {
          const p = spawnParticle(x, y);
          p.type = Math.random() > 0.4 ? 'heart' : 'star';
          p.vy = -0.8 - Math.random() * 1.0;
          p.vx = (Math.random() - 0.5) * 1.4;
          p.size = 11 + Math.random() * 7;
          newItems.push(p);
        }
        setParticles(prev => [...prev.slice(-60), ...newItems]);
      }
    }, 850);

    return () => clearInterval(interval);
  }, [spawnParticle]);

  // Disc heart emitter every now and then
  useEffect(() => {
    const interval = setInterval(() => {
      if (discRef.current) {
        const rect = discRef.current.getBoundingClientRect();
        const centerX = rect.left + rect.width / 2;
        const centerY = rect.top + rect.height / 2;
        
        const count = Math.floor(Math.random() * 2) + 1;
        const newHearts: Particle[] = [];
        for (let i = 0; i < count; i++) {
          const p = spawnParticle(
            centerX + (Math.random() - 0.5) * 16,
            centerY + (Math.random() - 0.5) * 16
          );
          p.type = 'heart';
          p.vy = -1.2 - Math.random() * 1.0;
          p.vx = (Math.random() - 0.5) * 1.2;
          p.size = 12 + Math.random() * 8;
          newHearts.push(p);
        }
        setParticles(prev => [...prev.slice(-60), ...newHearts]);
      }
    }, 1600);

    return () => clearInterval(interval);
  }, [spawnParticle]);

  // Heart sticker periodic emitter every now and then (like the disc)
  useEffect(() => {
    const interval = setInterval(() => {
      if (heartRef.current) {
        const rect = heartRef.current.getBoundingClientRect();
        const centerX = rect.left + rect.width / 2;
        const centerY = rect.top + rect.height / 2;
        
        const count = Math.floor(Math.random() * 2) + 1;
        const RED_PINK_PALETTE = ['#ef4444', '#f87171', '#f472b6', '#ec4899', '#f43f5e', '#ffffff'];
        const newHearts: Particle[] = [];
        for (let i = 0; i < count; i++) {
          const p = spawnParticle(
            centerX + (Math.random() - 0.5) * 16,
            centerY + (Math.random() - 0.5) * 16
          );
          p.type = 'heart';
          p.color = RED_PINK_PALETTE[Math.floor(Math.random() * RED_PINK_PALETTE.length)];
          p.vy = -1.2 - Math.random() * 1.0;
          p.vx = (Math.random() - 0.5) * 1.2;
          p.size = 12 + Math.random() * 8;
          newHearts.push(p);
        }
        setParticles(prev => [...prev.slice(-60), ...newHearts]);
      }
    }, 1800);

    return () => clearInterval(interval);
  }, [spawnParticle]);

  // Blue flower white hearts & stars emitter every now and then
  useEffect(() => {
    const interval = setInterval(() => {
      if (flowerRef.current) {
        const rect = flowerRef.current.getBoundingClientRect();
        const centerX = rect.left + rect.width / 2;
        const centerY = rect.top + rect.height / 2;
        
        const count = Math.floor(Math.random() * 2) + 1;
        const WHITE_PALETTE = ['#ffffff', '#f8fafc', '#f1f5f9', '#e2e8f0', '#dbeafe'];
        const types: Particle['type'][] = ['heart', 'star', 'four-star', 'sparkle'];
        const newItems: Particle[] = [];
        for (let i = 0; i < count; i++) {
          const p = spawnParticle(
            centerX + (Math.random() - 0.5) * 24,
            centerY + (Math.random() - 0.5) * 24
          );
          p.type = types[Math.floor(Math.random() * types.length)];
          p.color = WHITE_PALETTE[Math.floor(Math.random() * WHITE_PALETTE.length)];
          p.vy = -1.0 - Math.random() * 1.2;
          p.vx = (Math.random() - 0.5) * 1.4;
          p.size = 11 + Math.random() * 8;
          newItems.push(p);
        }
        setParticles(prev => [...prev.slice(-60), ...newItems]);
      }
    }, 1500);

    return () => clearInterval(interval);
  }, [spawnParticle]);

  // Handle pointer / mouse movement
  const handlePointerMove = useCallback((e: React.PointerEvent | MouseEvent | TouchEvent) => {
    let clientX = 0;
    let clientY = 0;

    if ('touches' in e && e.touches.length > 0) {
      clientX = e.touches[0].clientX;
      clientY = e.touches[0].clientY;
    } else if ('clientX' in e) {
      clientX = e.clientX;
      clientY = e.clientY;
    } else {
      return;
    }

    setMousePos({ x: clientX, y: clientY });

    // Check distance from last spawn
    if (!lastSpawnPos.current) {
      lastSpawnPos.current = { x: clientX, y: clientY };
    }

    const dist = Math.hypot(clientX - lastSpawnPos.current.x, clientY - lastSpawnPos.current.y);

    if (dist > 8 || isMouseDown.current) {
      lastSpawnPos.current = { x: clientX, y: clientY };
      const count = isMouseDown.current ? 3 : 1;
      const newItems: Particle[] = [];
      for (let i = 0; i < count; i++) {
        newItems.push(spawnParticle(clientX + (Math.random() - 0.5) * 8, clientY + (Math.random() - 0.5) * 8));
      }
      setParticles(prev => [...prev.slice(-60), ...newItems]);
    }
  }, [spawnParticle]);

  // Handle pointer down / click burst
  const handlePointerDown = useCallback((e: React.PointerEvent | MouseEvent | TouchEvent) => {
    isMouseDown.current = true;
    let clientX = 0;
    let clientY = 0;

    if ('touches' in e && e.touches.length > 0) {
      clientX = e.touches[0].clientX;
      clientY = e.touches[0].clientY;
    } else if ('clientX' in e) {
      clientX = e.clientX;
      clientY = e.clientY;
    } else {
      return;
    }

    setMousePos({ x: clientX, y: clientY });

    const burstParticles: Particle[] = [];
    const count = 14;
    for (let i = 0; i < count; i++) {
      burstParticles.push(spawnParticle(clientX, clientY, true));
    }
    setParticles(prev => [...prev.slice(-50), ...burstParticles]);
  }, [spawnParticle]);

  const handlePointerUp = useCallback(() => {
    isMouseDown.current = false;
  }, []);

  // Disc Click Handler (Replays / Plays music)
  const handleDiscClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (audioRef.current) {
      audioRef.current.currentTime = 0;
      audioRef.current.play().then(() => {
        setIsPlaying(true);
      }).catch(err => {
        console.log('Audio play error:', err);
      });
    }

    if (discRef.current) {
      const rect = discRef.current.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;
      const burst: Particle[] = [];
      for (let i = 0; i < 12; i++) {
        const p = spawnParticle(centerX, centerY, true);
        p.type = Math.random() > 0.25 ? 'heart' : 'sparkle';
        burst.push(p);
      }
      setParticles(prev => [...prev.slice(-50), ...burst]);
    }
  };

  const handleDiscHover = () => {
    if (discRef.current) {
      const rect = discRef.current.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;
      const hearts: Particle[] = [];
      for (let i = 0; i < 4; i++) {
        const p = spawnParticle(centerX, centerY, true);
        p.type = 'heart';
        hearts.push(p);
      }
      setParticles(prev => [...prev.slice(-50), ...hearts]);
    }
  };

  // Animation frame loop
  useEffect(() => {
    let animationFrameId: number;

    const updateParticles = () => {
      setParticles(prev =>
        prev
          .map(p => {
            const nextLife = p.life + 1;
            const progress = nextLife / p.maxLife;
            return {
              ...p,
              x: p.x + p.vx,
              y: p.y + p.vy,
              vy: p.vy * 0.98,
              vx: p.vx * 0.98,
              rotation: p.rotation + p.vRot,
              opacity: Math.max(0, 1 - progress),
              life: nextLife,
            };
          })
          .filter(p => p.life < p.maxLife && p.opacity > 0)
      );

      animationFrameId = requestAnimationFrame(updateParticles);
    };

    animationFrameId = requestAnimationFrame(updateParticles);
    return () => cancelAnimationFrame(animationFrameId);
  }, []);

  // Global listeners
  useEffect(() => {
    const onMouseMove = (e: MouseEvent) => handlePointerMove(e);
    const onMouseDown = (e: MouseEvent) => handlePointerDown(e);
    const onMouseUp = () => handlePointerUp();
    const onTouchMove = (e: TouchEvent) => handlePointerMove(e);
    const onTouchStart = (e: TouchEvent) => handlePointerDown(e);
    const onTouchEnd = () => handlePointerUp();

    window.addEventListener('mousemove', onMouseMove);
    window.addEventListener('mousedown', onMouseDown);
    window.addEventListener('mouseup', onMouseUp);
    window.addEventListener('touchmove', onTouchMove, { passive: true });
    window.addEventListener('touchstart', onTouchStart, { passive: true });
    window.addEventListener('touchend', onTouchEnd);

    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mousedown', onMouseDown);
      window.removeEventListener('mouseup', onMouseUp);
      window.removeEventListener('touchmove', onTouchMove);
      window.removeEventListener('touchstart', onTouchStart);
      window.removeEventListener('touchend', onTouchEnd);
    };
  }, [handlePointerMove, handlePointerDown, handlePointerUp]);

  return (
    <div className="relative w-screen h-screen overflow-hidden bg-[#112740] select-none">
      {/* Background Image perfect for all screen sizes */}
      <img
        src={bgImage}
        alt="Background"
        className="fixed inset-0 w-full h-full object-cover select-none pointer-events-none"
        referrerPolicy="no-referrer"
      />

      {/* Clipboard Aesthetic Scrapbook Frame Overlay */}
      <div className="fixed inset-0 m-auto pointer-events-none z-20 flex flex-col items-center justify-center w-[260px] h-[430px] sm:w-[320px] sm:h-[520px] max-w-[80vw] max-h-[68vh]">
        <div className="relative w-full h-full flex flex-col items-center justify-center">

          {/* Top Vanilla Clipboard Clip */}
          <div className="absolute -top-10 sm:-top-14 z-30 flex flex-col items-center transform -translate-x-1/2 left-1/2">
            <svg
              width="140"
              height="70"
              viewBox="0 0 160 80"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="w-28 sm:w-40 h-auto drop-shadow-[0_4px_8px_rgba(0,0,0,0.3)]"
            >
              {/* Outer Clip Contour (Vanilla Warm Cream) */}
              <path
                d="M40 75 L40 35 C40 25, 50 15, 60 15 L70 15 C72 5, 88 5, 90 15 L100 15 C110 15, 120 25, 120 35 L120 75 Z"
                fill="#fefae0"
                stroke="#d6ca98"
                strokeWidth="3"
                strokeLinejoin="round"
              />
              {/* Inner Clip Emboss */}
              <path
                d="M48 70 L48 37 C48 30, 55 22, 65 22 L95 22 C105 22, 112 30, 112 37 L112 70"
                fill="#fef08a"
                stroke="#caba6a"
                strokeWidth="2"
              />
              {/* Soft White Apron / Pocket Doodle on Clip */}
              <rect x="68" y="28" width="24" height="26" rx="4" fill="#ffffff" stroke="#e2e8f0" strokeWidth="1.5" />
              <path d="M72 28 L72 22 C72 19, 88 19, 88 22 L88 28" fill="none" stroke="#f59e0b" strokeWidth="2" />
              {/* Pocket details */}
              <circle cx="80" cy="38" r="3" fill="#38bdf8" opacity="0.85" />
              {/* Handwritten "Sushi" text */}
              <text x="80" y="65" textAnchor="middle" fill="#583f0f" fontSize="14" fontFamily="cursive, sans-serif" fontWeight="bold" letterSpacing="1">
                Sushi
              </text>
              {/* Small boots doodle on left */}
              <path d="M48 55 Q52 50 54 58 L52 64 Z" fill="#b45309" opacity="0.9" />
              {/* Small plant doodle on right */}
              <path d="M108 60 Q112 52 110 64" stroke="#38bdf8" strokeWidth="2" fill="none" />
            </svg>
          </div>

          {/* Main Frame Wrapper */}
          <div ref={frameRef} className="relative w-full h-full rounded-md shadow-[0_10px_30px_rgba(0,0,0,0.4)] p-3 sm:p-5 flex items-center justify-center bg-transparent overflow-visible">
            
            {/* Blue & White Gingham Checkered Fabric Background Frame */}
            <div 
              className="absolute inset-0 rounded-sm border-4 border-[#3a5878]/40"
              style={{
                backgroundColor: '#ffffff',
                backgroundImage: `
                  linear-gradient(90deg, rgba(58, 88, 120, 0.45) 50%, transparent 50%),
                  linear-gradient(rgba(58, 88, 120, 0.45) 50%, transparent 50%)
                `,
                backgroundSize: '24px 24px',
              }}
            />

            {/* Inner Light Sky Blue Tape Frame Margin / Canvas */}
            <div className="relative w-full h-full border-[6px] sm:border-[12px] border-[#adcbe3] bg-[#f9f8f3]/25 backdrop-blur-[1px] shadow-[inset_0_2px_8px_rgba(0,0,0,0.15)] flex items-center justify-center rounded-xs overflow-hidden">
              {/* Active Canvas Page Image (1.jpg to 10.jpg) */}
              <img
                key={currentPage}
                src={`/${currentPage}.jpg`}
                alt={`Page ${currentPage}`}
                className="w-full h-full object-cover rounded-xs transition-opacity duration-300 pointer-events-auto select-none"
                onError={(e) => {
                  const target = e.currentTarget;
                  if (target.src.endsWith('.jpg')) {
                    target.src = `/${currentPage}.png`;
                  }
                }}
              />

              {/* Hand-Drawn Sketchy Arrow Controls at the Sides */}
              <button
                onClick={handlePrevPage}
                className="absolute left-1.5 sm:left-2.5 top-1/2 -translate-y-1/2 z-20 pointer-events-auto p-1.5 sm:p-2 rounded-full bg-white/75 hover:bg-white/95 text-slate-800 shadow-md backdrop-blur-xs transition-all duration-200 hover:scale-110 active:scale-90 focus:outline-none group border border-slate-300/80 cursor-pointer"
                aria-label="Previous Page"
                title="Previous Page"
              >
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4 sm:w-5 sm:h-5 transform group-hover:-translate-x-0.5 transition-transform">
                  {/* Sketchy double-pass left arrow */}
                  <path d="M15 19 C12 16, 10 14, 8 12 C10 10, 12 8, 15 5" />
                  <path d="M14.5 18.5 C11.5 15.5, 9.8 13.8, 7.8 12 C9.8 10.2, 11.5 8.5, 14.5 5.5" opacity="0.6" strokeWidth="1.8" />
                </svg>
              </button>

              <button
                onClick={handleNextPage}
                className="absolute right-1.5 sm:right-2.5 top-1/2 -translate-y-1/2 z-20 pointer-events-auto p-1.5 sm:p-2 rounded-full bg-white/75 hover:bg-white/95 text-slate-800 shadow-md backdrop-blur-xs transition-all duration-200 hover:scale-110 active:scale-90 focus:outline-none group border border-slate-300/80 cursor-pointer"
                aria-label="Next Page"
                title="Next Page"
              >
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4 sm:w-5 sm:h-5 transform group-hover:translate-x-0.5 transition-transform">
                  {/* Sketchy double-pass right arrow */}
                  <path d="M9 5 C12 8, 14 10, 16 12 C14 14, 12 16, 9 19" />
                  <path d="M9.5 5.5 C12.5 8.5, 14.2 10.2, 16.2 12 C14.2 13.8, 12.5 15.5, 9.5 18.5" opacity="0.6" strokeWidth="1.8" />
                </svg>
              </button>

              {/* Page Indicator Text (No background, Crafty Girls font, white color) */}
              <div className="absolute bottom-1.5 sm:bottom-2 left-1/2 -translate-x-1/2 z-20 pointer-events-none text-white text-base sm:text-xl font-['Crafty_Girls',cursive] tracking-wider drop-shadow-[0_2px_4px_rgba(0,0,0,0.85)] select-none">
                {currentPage} / 10
              </div>

              {/* Page 8 Cute Glossy Candy OKEY Button (Placed slightly lower) */}
              {currentPage === 8 && (
                <div className="absolute top-[45%] sm:top-[42%] left-1/2 -translate-x-1/2 -translate-y-1/2 z-25 flex items-center justify-center pointer-events-auto">
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      setCurrentPage(9);
                    }}
                    className="relative group overflow-hidden px-4 sm:px-6 py-1.5 sm:py-2 rounded-full bg-gradient-to-b from-[#ff6192] via-[#f74378] to-[#e62960] text-white font-['Fredoka',sans-serif] font-black text-sm sm:text-base tracking-wider border-b-[3px] sm:border-b-[4px] border-[#a0153e] shadow-[0_4px_12px_rgba(160,21,62,0.4)] transition-all duration-150 hover:scale-110 active:scale-95 active:border-b-2 active:translate-y-0.5 cursor-pointer select-none flex items-center justify-center gap-1.5"
                    aria-label="Okey"
                  >
                    {/* Top-Left Glossy Specular Highlights */}
                    <span className="absolute top-0.5 left-1.5 sm:left-2.5 w-3 sm:w-5 h-1 sm:h-1.5 bg-white/80 rounded-full pointer-events-none" />
                    <span className="absolute top-0.5 left-5 sm:left-9 w-1 h-1 bg-white/80 rounded-full pointer-events-none" />
                    {/* Bottom-Right Glossy Highlight */}
                    <span className="absolute bottom-1 right-2 sm:right-3 w-1 h-1 bg-white/70 rounded-full pointer-events-none" />

                    <span className="relative z-10 drop-shadow-[0_1.5px_1px_rgba(130,10,40,0.8)]">OKEY</span>
                    <span className="relative z-10 text-xs sm:text-sm transition-transform group-hover:scale-125">✨</span>
                  </button>
                </div>
              )}

              {/* Page 10 Menu Section */}
              {currentPage === 10 && (
                <div className="absolute top-[48%] sm:top-[46%] left-1/2 -translate-x-1/2 -translate-y-1/2 z-25 flex flex-col items-center justify-center gap-2 sm:gap-3 pointer-events-auto w-full max-w-[240px] sm:max-w-[280px]">
                  {/* Menu Title Text */}
                  <h2 className="text-xl sm:text-3xl font-['Crafty_Girls',cursive] font-bold text-white tracking-widest drop-shadow-[0_3px_6px_rgba(0,0,0,0.8)] select-none mb-1">
                    MENU
                  </h2>

                  {/* 1. Gallery and Memories */}
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      setMenuPopup('gallery');
                    }}
                    className="w-full relative group overflow-hidden px-4 sm:px-5 py-1.5 sm:py-2 rounded-full bg-gradient-to-b from-[#ff6192] via-[#f74378] to-[#e62960] text-white font-['Fredoka',sans-serif] font-bold text-xs sm:text-base tracking-wider border-b-[3px] sm:border-b-[4px] border-[#a0153e] shadow-[0_4px_12px_rgba(160,21,62,0.4)] transition-all duration-150 hover:scale-105 active:scale-95 active:border-b-2 active:translate-y-0.5 cursor-pointer select-none flex items-center justify-center gap-1.5"
                  >
                    <span className="absolute top-0.5 left-2 sm:left-3 w-4 sm:w-6 h-1 bg-white/80 rounded-full pointer-events-none" />
                    <span className="relative z-10 drop-shadow-[0_1.5px_1px_rgba(130,10,40,0.8)]">Gallery & Memories</span>
                    <span className="relative z-10 text-xs sm:text-sm">🖼️</span>
                  </button>

                  {/* 2. Notes */}
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      setMenuPopup('notes');
                    }}
                    className="w-full relative group overflow-hidden px-4 sm:px-5 py-1.5 sm:py-2 rounded-full bg-gradient-to-b from-[#ffaa48] via-[#f58f27] to-[#e6790d] text-white font-['Fredoka',sans-serif] font-bold text-xs sm:text-base tracking-wider border-b-[3px] sm:border-b-[4px] border-[#a35100] shadow-[0_4px_12px_rgba(163,81,0,0.4)] transition-all duration-150 hover:scale-105 active:scale-95 active:border-b-2 active:translate-y-0.5 cursor-pointer select-none flex items-center justify-center gap-1.5"
                  >
                    <span className="absolute top-0.5 left-2 sm:left-3 w-4 sm:w-6 h-1 bg-white/80 rounded-full pointer-events-none" />
                    <span className="relative z-10 drop-shadow-[0_1.5px_1px_rgba(130,60,0,0.8)]">Notes</span>
                    <span className="relative z-10 text-xs sm:text-sm">📝</span>
                  </button>

                  {/* 3. Music */}
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      window.open('https://open.spotify.com/playlist/37i9dQZF1EJxQWBKJ0Jn2z?si=127af308aabf4c25', '_blank', 'noopener,noreferrer');
                    }}
                    className="w-full relative group overflow-hidden px-4 sm:px-5 py-1.5 sm:py-2 rounded-full bg-gradient-to-b from-[#b36bf5] via-[#9842e8] to-[#8026d4] text-white font-['Fredoka',sans-serif] font-bold text-xs sm:text-base tracking-wider border-b-[3px] sm:border-b-[4px] border-[#531094] shadow-[0_4px_12px_rgba(83,16,148,0.4)] transition-all duration-150 hover:scale-105 active:scale-95 active:border-b-2 active:translate-y-0.5 cursor-pointer select-none flex items-center justify-center gap-1.5"
                  >
                    <span className="absolute top-0.5 left-2 sm:left-3 w-4 sm:w-6 h-1 bg-white/80 rounded-full pointer-events-none" />
                    <span className="relative z-10 drop-shadow-[0_1.5px_1px_rgba(60,10,100,0.8)]">Music</span>
                    <span className="relative z-10 text-xs sm:text-sm">🎵</span>
                  </button>

                  {/* 4. Back */}
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      setMenuPopup(null);
                      setCurrentPage(1);
                    }}
                    className="w-full relative group overflow-hidden px-4 sm:px-5 py-1.5 sm:py-2 rounded-full bg-gradient-to-b from-[#4ee3e8] via-[#32c2c7] to-[#1cb0b5] text-white font-['Fredoka',sans-serif] font-bold text-xs sm:text-base tracking-wider border-b-[3px] sm:border-b-[4px] border-[#10787c] shadow-[0_4px_12px_rgba(16,120,124,0.4)] transition-all duration-150 hover:scale-105 active:scale-95 active:border-b-2 active:translate-y-0.5 cursor-pointer select-none flex items-center justify-center gap-1.5"
                  >
                    <span className="absolute top-0.5 left-2 sm:left-3 w-4 sm:w-6 h-1 bg-white/80 rounded-full pointer-events-none" />
                    <span className="relative z-10 drop-shadow-[0_1.5px_1px_rgba(10,80,85,0.8)]">Back</span>
                    <span className="relative z-10 text-xs sm:text-sm">↩️</span>
                  </button>
                </div>
              )}

              {/* Popup Modal Overlay for Gallery & Notes on Page 10 */}
              {menuPopup && currentPage === 10 && (
                <div 
                  onClick={(e) => { e.stopPropagation(); setMenuPopup(null); }}
                  className="absolute inset-0 z-30 bg-black/45 backdrop-blur-[2px] flex items-center justify-center p-4 pointer-events-auto cursor-pointer"
                >
                  <div 
                    onClick={(e) => e.stopPropagation()}
                    className="relative bg-white/95 rounded-2xl p-5 sm:p-6 shadow-2xl border-4 border-[#ff6192] text-center max-w-[88%] sm:max-w-[80%] pointer-events-auto"
                  >
                    <button
                      onClick={(e) => { e.stopPropagation(); setMenuPopup(null); }}
                      className="absolute -top-3 -right-3 w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-rose-500 text-white font-bold text-xs sm:text-sm flex items-center justify-center shadow-md hover:scale-110 cursor-pointer border-2 border-white"
                      aria-label="Close"
                    >
                      ✕
                    </button>

                    {menuPopup === 'gallery' && (
                      <>
                        <div className="text-2xl sm:text-3xl mb-2">🖼️✨</div>
                        <p className="font-['Crafty_Girls',cursive] font-bold text-base sm:text-xl text-rose-600 tracking-wide leading-relaxed">
                          THIS WILL CONTAIN OUR PICTURES
                        </p>
                        <button
                          onClick={(e) => { e.stopPropagation(); setMenuPopup(null); }}
                          className="mt-3 sm:mt-4 px-4 sm:px-5 py-1 sm:py-1.5 rounded-full bg-gradient-to-r from-pink-400 to-rose-500 text-white font-['Fredoka',sans-serif] font-bold text-xs sm:text-sm shadow-md hover:scale-105 active:scale-95 cursor-pointer"
                        >
                          Okay 💖
                        </button>
                      </>
                    )}

                    {menuPopup === 'notes' && (
                      <>
                        <div className="text-2xl sm:text-3xl mb-2">💌📜</div>
                        <p className="font-['Crafty_Girls',cursive] font-bold text-base sm:text-xl text-amber-700 tracking-wide leading-relaxed">
                          1 unread note - i love you
                        </p>
                        <button
                          onClick={(e) => { e.stopPropagation(); setMenuPopup(null); }}
                          className="mt-3 sm:mt-4 px-4 sm:px-5 py-1 sm:py-1.5 rounded-full bg-gradient-to-r from-amber-400 to-orange-500 text-white font-['Fredoka',sans-serif] font-bold text-xs sm:text-sm shadow-md hover:scale-105 active:scale-95 cursor-pointer"
                        >
                          Aww 💕
                        </button>
                      </>
                    )}
                  </div>
                </div>
              )}
              {currentPage === 7 && (
                <div className="absolute top-[32%] sm:top-[28%] left-1/2 -translate-x-1/2 -translate-y-1/2 z-25 flex items-center justify-center gap-3 sm:gap-6 pointer-events-auto">
                  {/* YES Button (Pink Candy Glossy Pill) */}
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      setCurrentPage(8);
                    }}
                    className="relative group overflow-hidden px-4 sm:px-6 py-1.5 sm:py-2 rounded-full bg-gradient-to-b from-[#ff6192] via-[#f74378] to-[#e62960] text-white font-['Fredoka',sans-serif] font-black text-sm sm:text-lg tracking-wider border-b-[3px] sm:border-b-[4px] border-[#a0153e] shadow-[0_4px_12px_rgba(160,21,62,0.4)] transition-all duration-150 hover:scale-110 active:scale-95 active:border-b-2 active:translate-y-0.5 cursor-pointer select-none flex items-center justify-center gap-1"
                    aria-label="Yes"
                  >
                    {/* Top-Left Glossy Specular Highlights */}
                    <span className="absolute top-0.5 left-1.5 sm:left-2.5 w-3 sm:w-5 h-1 sm:h-1.5 bg-white/80 rounded-full pointer-events-none" />
                    <span className="absolute top-0.5 left-5 sm:left-9 w-1 h-1 bg-white/80 rounded-full pointer-events-none" />
                    {/* Bottom-Right Glossy Highlight */}
                    <span className="absolute bottom-1 right-2 sm:right-3 w-1 h-1 bg-white/70 rounded-full pointer-events-none" />
                    
                    <span className="relative z-10 drop-shadow-[0_1.5px_1px_rgba(130,10,40,0.8)]">YES</span>
                    <span className="relative z-10 text-xs sm:text-base transition-transform group-hover:scale-125">💖</span>
                  </button>

                  {/* NO Button (Turquoise / Cyan Candy Glossy Pill) */}
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      setCurrentPage(1);
                    }}
                    className="relative group overflow-hidden px-4 sm:px-6 py-1.5 sm:py-2 rounded-full bg-gradient-to-b from-[#4ee3e8] via-[#32c2c7] to-[#1cb0b5] text-white font-['Fredoka',sans-serif] font-black text-sm sm:text-lg tracking-wider border-b-[3px] sm:border-b-[4px] border-[#10787c] shadow-[0_4px_12px_rgba(16,120,124,0.4)] transition-all duration-150 hover:scale-110 active:scale-95 active:border-b-2 active:translate-y-0.5 cursor-pointer select-none flex items-center justify-center gap-1"
                    aria-label="No"
                  >
                    {/* Top-Left Glossy Specular Highlights */}
                    <span className="absolute top-0.5 left-1.5 sm:left-2.5 w-3 sm:w-5 h-1 sm:h-1.5 bg-white/80 rounded-full pointer-events-none" />
                    <span className="absolute top-0.5 left-5 sm:left-9 w-1 h-1 bg-white/80 rounded-full pointer-events-none" />
                    {/* Bottom-Right Glossy Highlight */}
                    <span className="absolute bottom-1 right-2 sm:right-3 w-1 h-1 bg-white/70 rounded-full pointer-events-none" />

                    <span className="relative z-10 drop-shadow-[0_1.5px_1px_rgba(10,80,85,0.8)]">NO</span>
                    <span className="relative z-10 text-xs sm:text-base transition-transform group-hover:scale-125">🥺</span>
                  </button>
                </div>
              )}

              {/* Subtle inner crumpled line texture */}
              <div className="absolute inset-0 border border-black/10 pointer-events-none" />
            </div>

            {/* Top-Left Corner: weblove.png (draggable, snaps back, releases webs) */}
            <motion.div
              ref={webloveRef}
              onClick={handleWebloveClick}
              onMouseEnter={handleWebloveHover}
              title="Drag or click for webs!"
              drag
              dragSnapToOrigin
              dragElastic={0.25}
              whileDrag={{ scale: 1.25, cursor: 'grabbing', zIndex: 60 }}
              className="absolute -top-5 -left-5 sm:-top-7 sm:-left-7 z-30 pointer-events-auto cursor-grab group"
            >
              <img
                src="/weblove.png"
                alt="Web Love"
                className="w-18 sm:w-26 md:w-30 object-contain drop-shadow-[0_4px_12px_rgba(0,0,0,0.35)] transform -rotate-6 transition-transform duration-300 ease-out group-hover:scale-120 group-hover:-rotate-12 select-none pointer-events-none"
              />
            </motion.div>

            {/* Top-Right Corner: clip2.png + heart.png (draggable, snaps back, releases hearts) */}
            <motion.div
              ref={heartRef}
              onClick={handleHeartClick}
              onMouseEnter={handleHeartHover}
              title="Drag or click for red hearts!"
              drag
              dragSnapToOrigin
              dragElastic={0.25}
              whileDrag={{ scale: 1.25, cursor: 'grabbing', zIndex: 60 }}
              className="absolute -top-14 -right-5 sm:-top-20 sm:-right-7 md:-top-24 md:-right-9 z-30 pointer-events-auto cursor-grab"
            >
              <div className="relative inline-flex items-center justify-center transform rotate-12 transition-transform duration-300 ease-out group">
                {/* clip2.png */}
                <img
                  src="/clip2.png"
                  alt="Clip"
                  className="w-24 sm:w-32 md:w-38 object-contain drop-shadow-[0_6px_14px_rgba(0,0,0,0.4)] block transition-transform duration-300 ease-out group-hover:scale-115 group-hover:rotate-6 select-none pointer-events-none"
                />
                {/* heart.png centered on top of clip2.png */}
                <div className="absolute top-[52%] left-[53%] -translate-x-1/2 -translate-y-1/2 w-10 h-10 sm:w-14 sm:h-14 flex items-center justify-center pointer-events-none">
                  <img
                    src="/heart.png"
                    alt="Heart"
                    className="w-full h-full object-contain transition-transform duration-300 ease-out group-hover:scale-125 drop-shadow-[0_2px_10px_rgba(239,68,68,0.85)] select-none pointer-events-none"
                  />
                </div>
              </div>
            </motion.div>

            {/* Bottom-Left Corner: hib.png (draggable, snaps back, enlarges) */}
            <motion.div
              drag
              dragSnapToOrigin
              dragElastic={0.25}
              whileDrag={{ scale: 1.25, cursor: 'grabbing', zIndex: 60 }}
              className="absolute -bottom-6 -left-5 sm:-bottom-8 sm:-left-7 md:-bottom-10 md:-left-9 z-30 pointer-events-auto cursor-grab group"
            >
              <img
                src="/hib.png"
                alt="Hibiscus"
                className="w-22 sm:w-30 md:w-36 object-contain drop-shadow-[0_6px_16px_rgba(0,0,0,0.4)] transform -rotate-6 transition-transform duration-300 ease-out group-hover:scale-120 group-hover:-rotate-12 select-none pointer-events-none"
              />
            </motion.div>

            {/* Bottom-Right Corner: blueflower.png (draggable, snaps back, releases flowers) */}
            <motion.div
              ref={flowerRef}
              onClick={handleFlowerClick}
              onMouseEnter={handleFlowerHover}
              title="Drag or click for flowers!"
              drag
              dragSnapToOrigin
              dragElastic={0.25}
              whileDrag={{ scale: 1.25, cursor: 'grabbing', zIndex: 60 }}
              className="absolute -bottom-24 -right-6 sm:-bottom-32 sm:-right-9 md:-bottom-40 md:-right-12 z-30 pointer-events-auto cursor-grab group"
            >
              <img
                src="/blueflower.png"
                alt="Blue Flower"
                className="w-32 sm:w-44 md:w-52 object-contain drop-shadow-[0_6px_16px_rgba(0,0,0,0.4)] transform rotate-12 transition-transform duration-300 ease-out group-hover:scale-120 group-hover:rotate-18 select-none pointer-events-none"
              />
            </motion.div>

          </div>
        </div>
      </div>

      {/* Audio Element */}
      <audio ref={audioRef} src="/Lovers Rock.mp3" loop />

      {/* Particle Trail Layer */}
      <svg className="fixed inset-0 w-full h-full pointer-events-none z-40">
        {particles.map(p => {
          return (
            <g
              key={p.id}
              transform={`translate(${p.x}, ${p.y}) rotate(${p.rotation}) scale(${p.opacity})`}
              style={{ opacity: p.opacity, filter: `drop-shadow(0 0 4px ${p.color})` }}
            >
              {p.type === 'heart' && (
                <path
                  d="M0,4 C-2,-2 -8,0 -8,4 C-8,8 0,13 0,14 C0,13 8,8 8,4 C8,0 2,-2 0,4 Z"
                  fill="none"
                  stroke={p.color}
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              )}
              {p.type === 'star' && (
                <polygon
                  points="0,-7 2,-2 7,-2 3,1 5,6 0,3 -5,6 -3,1 -7,-2 -2,-2"
                  fill="none"
                  stroke={p.color}
                  strokeWidth="1.2"
                  strokeLinejoin="round"
                />
              )}
              {p.type === 'four-star' && (
                <path
                  d="M0,-8 Q0,0 -8,0 Q0,0 0,8 Q0,0 8,0 Q0,0 0,-8 Z"
                  fill={p.color}
                  opacity={0.85}
                />
              )}
              {p.type === 'sparkle' && (
                <circle cx="0" cy="0" r="2.5" fill={p.color} />
              )}
              {p.type === 'ring' && (
                <circle cx="0" cy="0" r="4" fill="none" stroke={p.color} strokeWidth="1" />
              )}
              {p.type === 'web' && (
                <g stroke={p.color} strokeWidth="1.2" fill="none" strokeLinecap="round" strokeLinejoin="round">
                  <line x1="0" y1="-8" x2="0" y2="8" />
                  <line x1="-8" y1="0" x2="8" y2="0" />
                  <line x1="-5.6" y1="-5.6" x2="5.6" y2="5.6" />
                  <line x1="-5.6" y1="5.6" x2="5.6" y2="-5.6" />
                  <path d="M 0,-3.5 L 2.5,-2.5 L 3.5,0 L 2.5,2.5 L 0,3.5 L -2.5,2.5 L -3.5,0 L -2.5,-2.5 Z" />
                  <path d="M 0,-7 L 5,-5 L 7,0 L 5,5 L 0,7 L -5,5 L -7,0 L -5,-5 Z" />
                </g>
              )}
              {p.type === 'flower' && (
                <g stroke={p.color} fill={p.color} fillOpacity="0.45" strokeWidth="1" strokeLinejoin="round">
                  <circle cx="0" cy="-5" r="3.2" />
                  <circle cx="4.75" cy="-1.54" r="3.2" />
                  <circle cx="2.94" cy="4.05" r="3.2" />
                  <circle cx="-2.94" cy="4.05" r="3.2" />
                  <circle cx="-4.75" cy="-1.54" r="3.2" />
                  <circle cx="0" cy="0" r="2.2" fill="#fef08a" stroke="#eab308" strokeWidth="0.8" fillOpacity="1" />
                </g>
              )}
            </g>
          );
        })}
      </svg>

      {/* Disc Button in Bottom Right Corner (draggable, snaps back) */}
      <motion.button
        ref={discRef}
        onClick={handleDiscClick}
        onMouseEnter={handleDiscHover}
        title="Play / Replay Lovers Rock"
        drag
        dragSnapToOrigin
        dragElastic={0.25}
        whileDrag={{ scale: 1.25, cursor: 'grabbing', zIndex: 60 }}
        className="fixed bottom-6 right-6 z-40 p-0 border-0 bg-transparent outline-none group cursor-grab"
      >
        <img
          src="/Disc.png"
          alt="Disc"
          className={`w-16 h-16 sm:w-20 sm:h-20 object-contain transition-all duration-300 ease-out transform group-hover:scale-125 group-hover:drop-shadow-[0_0_20px_#7dd3fc] drop-shadow-[0_4px_10px_rgba(0,0,0,0.5)] select-none pointer-events-none ${
            isPlaying ? 'animate-spin' : 'hover:rotate-12'
          }`}
          style={{ animationDuration: '6s' }}
        />
      </motion.button>

      {/* Custom Tilted Thin Heart Cursor */}
      {mousePos && (
        <div
          className="fixed top-0 left-0 pointer-events-none z-50 transition-transform duration-75 ease-out"
          style={{
            transform: `translate3d(${mousePos.x}px, ${mousePos.y}px, 0) translate(-50%, -50%)`,
          }}
        >
          <div className="transform -rotate-18 scale-100">
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="drop-shadow-[0_0_8px_rgba(125,211,252,0.85)]"
            >
              <path
                d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"
                fill="rgba(186, 230, 253, 0.15)"
                stroke="#7dd3fc"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>
        </div>
      )}
    </div>
  );
}

