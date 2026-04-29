import React, { useRef, useEffect, useState } from 'react';

interface HeartScratchCardProps {
  children: React.ReactNode;
  onThresholdReached?: () => void;
}

export const HeartScratchCard: React.FC<HeartScratchCardProps> = ({ 
  children,
  onThresholdReached
}) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [isScratching, setIsScratching] = useState(false);
  const [thresholdMet, setThresholdMet] = useState(false);
  const lastCheckTime = useRef(0);

  // A refined "classic" symmetrical heart shape path (normalized 100x100)
  // Bounding box: X(5 to 95), Y(10 to 95). Center: X=50, Y=52.5
  const HEART_PATH_DATA = "M50,25 C45,10 5,10 5,40 C5,70 50,95 50,95 C50,95 95,70 95,40 C95,10 55,10 50,25 Z";

  const drawHeartPath = (ctx: CanvasRenderingContext2D, scale: number) => {
    ctx.beginPath();
    ctx.moveTo(50 * scale, 25 * scale);
    ctx.bezierCurveTo(45 * scale, 10 * scale, 5 * scale, 10 * scale, 5 * scale, 40 * scale);
    ctx.bezierCurveTo(5 * scale, 70 * scale, 50 * scale, 95 * scale, 50 * scale, 95 * scale);
    ctx.bezierCurveTo(50 * scale, 95 * scale, 95 * scale, 70 * scale, 95 * scale, 40 * scale);
    ctx.bezierCurveTo(95 * scale, 10 * scale, 55 * scale, 10 * scale, 50 * scale, 25 * scale);
    ctx.closePath();
  };

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || !containerRef.current) return;

    const ctx = canvas.getContext('2d', { willReadFrequently: true });
    if (!ctx) return;

    const initCanvas = () => {
      const rect = containerRef.current!.getBoundingClientRect();
      const dpr = window.devicePixelRatio || 1;
      
      canvas.width = rect.width * dpr;
      canvas.height = rect.height * dpr;
      ctx.scale(dpr, dpr);

      const scale = rect.width / 100;
      ctx.clearRect(0, 0, rect.width, rect.height);

      // 1. Draw Gold Foil Masked to Heart
      ctx.save();
      drawHeartPath(ctx, scale);
      ctx.clip();

      const gradient = ctx.createLinearGradient(0, 0, rect.width, rect.height);
      gradient.addColorStop(0, '#BF953F');
      gradient.addColorStop(0.2, '#FCF6BA');
      gradient.addColorStop(0.4, '#B38728');
      gradient.addColorStop(0.6, '#FBF5B7');
      gradient.addColorStop(0.8, '#AA8A2E');
      gradient.addColorStop(1, '#B38728');
      
      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, rect.width, rect.height);

      ctx.globalAlpha = 0.4;
      for (let i = 0; i < 4000; i++) {
        const gx = Math.random() * rect.width;
        const gy = Math.random() * rect.height;
        ctx.fillStyle = Math.random() > 0.5 ? '#FFF' : '#D4AF37';
        ctx.fillRect(gx, gy, 1, 1);
      }
      ctx.restore();
    };

    initCanvas();
    window.addEventListener('resize', initCanvas);
    return () => window.removeEventListener('resize', initCanvas);
  }, []);

  const handlePointerDown = (e: React.PointerEvent) => {
    setIsScratching(true);
    scratch(e);
  };

  const handlePointerMove = (e: React.PointerEvent) => {
    if (!isScratching) return;
    scratch(e);
  };

  const handlePointerUp = () => setIsScratching(false);

  const scratch = (e: React.PointerEvent) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const rect = canvas.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    ctx.globalCompositeOperation = 'destination-out';
    ctx.beginPath();
    ctx.arc(x, y, 25, 0, Math.PI * 2);
    ctx.fill();

    checkPercentage();
  };

  const checkPercentage = () => {
    if (thresholdMet) return;
    const now = Date.now();
    if (now - lastCheckTime.current < 400) return;
    lastCheckTime.current = now;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const dpr = window.devicePixelRatio || 1;
    const rect = canvas.getBoundingClientRect();
    const imageData = ctx.getImageData(0, 0, rect.width * dpr, rect.height * dpr);
    const pixels = imageData.data;
    let transparent = 0;
    
    for (let i = 0; i < pixels.length; i += 4) {
      if (pixels[i + 3] === 0) transparent++;
    }

    const totalPixels = pixels.length / 4;
    const transparencyRatio = (transparent / totalPixels);

    // Trigger at ~80% of heart area
    if (transparencyRatio > 0.32) {
      setThresholdMet(true);
      onThresholdReached?.();
    }
  };

  return (
    <div className="relative w-full aspect-square max-w-[600px] mx-auto flex items-center justify-center select-none" ref={containerRef}>
      <svg width="0" height="0" className="absolute">
        <defs>
          <clipPath id="heartClip" clipPathUnits="objectBoundingBox">
            <path d="M0.5,0.25 C0.45,0.1 0.05,0.1 0.05,0.4 C0.05,0.7 0.5,0.95 0.5,0.95 C0.5,0.95 0.95,0.7 0.95,0.4 C0.95,0.1 0.55,0.1 0.5,0.25 Z" />
          </clipPath>
        </defs>
      </svg>

      {/* Hidden Content Layer */}
      <div 
        className="absolute inset-0 flex items-center justify-center pointer-events-none z-0"
        style={{ clipPath: 'url(#heartClip)' }}
      >
        <div className="w-[85%] h-[85%] flex items-center justify-center text-center">
          {children}
        </div>
      </div>

      {/* Dashed Heart Outline - TIGHT HUG (1-2px gap) */}
      <div className="absolute inset-0 w-full h-full pointer-events-none z-10 flex items-center justify-center">
        <svg 
          className="w-full h-full" 
          viewBox="0 0 100 100"
          preserveAspectRatio="xMidYMid meet"
        >
          <path 
            d={HEART_PATH_DATA} 
            stroke="#D4AF37" 
            strokeWidth="0.8"
            strokeDasharray="2 2"
            fill="none"
            /* 
              TIGHT OFFSET FIX:
              - Using scale(1.008) instead of scale(1.02) to achieve ~1.5px gap on a 500px canvas.
              - Scaling around the visual center (50, 52.5) instead of (50, 50) for perfect alignment.
            */
            transform="translate(50, 52.5) scale(1.008) translate(-50, -52.5)"
            opacity="0.8"
          />
        </svg>
      </div>

      {/* Scratch Canvas Overlay */}
      <canvas
        ref={canvasRef}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerLeave={handlePointerUp}
        className="absolute inset-0 w-full h-full cursor-crosshair z-20"
        style={{ touchAction: 'none' }}
      />
    </div>
  );
};
