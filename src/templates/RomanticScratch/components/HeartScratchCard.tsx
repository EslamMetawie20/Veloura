import React, { useRef, useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface HeartScratchCardProps {
  onComplete?: () => void;
  isRevealed?: boolean;
  children: React.ReactNode;
}

export const HeartScratchCard: React.FC<HeartScratchCardProps> = ({ 
  onComplete, 
  isRevealed = false,
  children 
}) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [isInitialized, setIsInitialized] = useState(false);
  const [scratchedPercentage, setScratchedPercentage] = useState(0);
  const [isScratching, setIsScratching] = useState(false);
  const [particles, setParticles] = useState<{ id: number; x: number; y: number; size: number; color: string }[]>([]);

  // Draw heart path
  const drawHeart = (ctx: CanvasRenderingContext2D, x: number, y: number, width: number, height: number) => {
    ctx.beginPath();
    const topCurveHeight = height * 0.3;
    ctx.moveTo(x, y + topCurveHeight);
    // Top left curve
    ctx.bezierCurveTo(
      x, y, 
      x - width / 2, y, 
      x - width / 2, y + topCurveHeight
    );
    // Bottom left curve
    ctx.bezierCurveTo(
      x - width / 2, y + (height + topCurveHeight) / 2, 
      x, y + (height + topCurveHeight) / 2, 
      x, y + height
    );
    // Bottom right curve
    ctx.bezierCurveTo(
      x, y + (height + topCurveHeight) / 2, 
      x + width / 2, y + (height + topCurveHeight) / 2, 
      x + width / 2, y + topCurveHeight
    );
    // Top right curve
    ctx.bezierCurveTo(
      x + width / 2, y, 
      x, y, 
      x, y + topCurveHeight
    );
    ctx.closePath();
  };

  useEffect(() => {
    if (isRevealed || !canvasRef.current || !containerRef.current) return;

    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d', { willReadFrequently: true });
    if (!ctx) return;

    const resizeCanvas = () => {
      const rect = containerRef.current?.getBoundingClientRect();
      if (rect) {
        canvas.width = rect.width;
        canvas.height = rect.height;
        initCanvas();
      }
    };

    const initCanvas = () => {
      const w = canvas.width;
      const h = canvas.height;
      
      // Clear
      ctx.clearRect(0, 0, w, h);

      // Create Gold Foil Base
      const gradient = ctx.createLinearGradient(0, 0, w, h);
      gradient.addColorStop(0, '#BF953F');
      gradient.addColorStop(0.25, '#FCF6BA');
      gradient.addColorStop(0.5, '#B38728');
      gradient.addColorStop(0.75, '#FBF5B7');
      gradient.addColorStop(1, '#AA8A2E');

      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, w, h);

      // Add Texture / Grain
      ctx.globalAlpha = 0.2;
      for (let i = 0; i < 10000; i++) {
        const x = Math.random() * w;
        const y = Math.random() * h;
        const size = Math.random() * 2;
        ctx.fillStyle = i % 2 === 0 ? '#FFFFFF' : '#000000';
        ctx.fillRect(x, y, size, size);
      }
      ctx.globalAlpha = 1.0;

      // Add Sparkles
      for (let i = 0; i < 150; i++) {
        const x = Math.random() * w;
        const y = Math.random() * h;
        const size = Math.random() * 3;
        ctx.fillStyle = '#FFF';
        ctx.shadowBlur = 10;
        ctx.shadowColor = '#FCF6BA';
        ctx.beginPath();
        ctx.arc(x, y, size / 2, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.shadowBlur = 0;

      // Masking to heart shape
      ctx.globalCompositeOperation = 'destination-in';
      drawHeart(ctx, w / 2, h / 4, w * 0.8, h * 0.7);
      ctx.fill();
      
      // Reset composite for scratching
      ctx.globalCompositeOperation = 'source-over';
      
      setIsInitialized(true);
    };

    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    return () => window.removeEventListener('resize', resizeCanvas);
  }, [isRevealed]);

  const scratch = (x: number, y: number) => {
    if (isRevealed || !canvasRef.current) return;
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    ctx.globalCompositeOperation = 'destination-out';
    ctx.beginPath();
    ctx.arc(x, y, 25, 0, Math.PI * 2);
    ctx.fill();

    // Create particles
    const newParticles = Array.from({ length: 3 }).map(() => ({
      id: Math.random(),
      x,
      y,
      size: Math.random() * 4 + 2,
      color: Math.random() > 0.5 ? '#D4AF37' : '#F1D382'
    }));
    setParticles(prev => [...prev, ...newParticles].slice(-50));

    // Calculate percentage
    checkPercentage();
  };

  const lastCheckTime = useRef(0);
  const checkPercentage = () => {
    if (isRevealed || !canvasRef.current) return;
    
    const now = Date.now();
    if (now - lastCheckTime.current < 100) return; // Only check every 100ms
    lastCheckTime.current = now;

    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
    const pixels = imageData.data;
    let transparent = 0;
    for (let i = 0; i < pixels.length; i += 4) {
      if (pixels[i + 3] < 128) transparent++;
    }
    const percentage = (transparent / (pixels.length / 4)) * 100;
    
    // Adjust percentage based on the heart area (roughly 50% of canvas is the heart)
    // If we reach a high enough percentage of the heart being scratched, reveal all
    if (percentage > 35 && !isRevealed) {
      onComplete?.();
    }
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isScratching) return;
    const rect = canvasRef.current?.getBoundingClientRect();
    if (rect) {
      scratch(e.clientX - rect.left, e.clientY - rect.top);
    }
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    const rect = canvasRef.current?.getBoundingClientRect();
    if (rect && e.touches[0]) {
      scratch(e.touches[0].clientX - rect.left, e.touches[0].clientY - rect.top);
    }
  };

  return (
    <div className="relative w-full max-w-[400px] aspect-[4/5] mx-auto" ref={containerRef}>
      {/* Revealed Content */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <div className="w-full h-full flex items-center justify-center p-8">
          {children}
        </div>
      </div>

      {/* Heart Outline (always visible behind or above) */}
      <svg 
        className="absolute inset-0 w-full h-full pointer-events-none z-10" 
        viewBox="0 0 400 500"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path 
          d="M200 150 C 200 100, 40 100, 40 250 C 40 375, 200 375, 200 500 C 200 375, 360 375, 360 250 C 360 100, 200 100, 200 150 Z" 
          stroke="#D4AF37" 
          strokeWidth="2"
          strokeDasharray="5 5"
          opacity={isRevealed ? 0 : 0.5}
        />
      </svg>

      {/* Scratch Canvas */}
      <AnimatePresence>
        {!isRevealed && (
          <motion.canvas
            ref={canvasRef}
            exit={{ opacity: 0, transition: { duration: 1 } }}
            onMouseDown={() => setIsScratching(true)}
            onMouseUp={() => setIsScratching(false)}
            onMouseLeave={() => setIsScratching(false)}
            onMouseMove={handleMouseMove}
            onTouchStart={() => setIsScratching(true)}
            onTouchEnd={() => setIsScratching(false)}
            onTouchMove={handleTouchMove}
            className="absolute inset-0 w-full h-full cursor-crosshair z-20"
            style={{ touchAction: 'none' }}
          />
        )}
      </AnimatePresence>

      {/* Particles Effect */}
      {particles.map(p => (
        <motion.div
          key={p.id}
          initial={{ x: p.x, y: p.y, opacity: 1, scale: 1 }}
          animate={{ 
            y: p.y + 100, 
            x: p.x + (Math.random() - 0.5) * 50, 
            opacity: 0, 
            scale: 0,
            rotate: Math.random() * 360
          }}
          transition={{ duration: 1.5, ease: "easeOut" }}
          className="absolute pointer-events-none z-30"
          style={{ 
            width: p.size, 
            height: p.size, 
            backgroundColor: p.color,
            borderRadius: '2px',
            boxShadow: '0 0 10px #F1D382'
          }}
        />
      ))}
    </div>
  );
};
