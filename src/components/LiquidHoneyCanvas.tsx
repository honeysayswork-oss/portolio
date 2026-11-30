import React, { useEffect, useRef, useState } from 'react';

interface Droplet {
  x: number;
  y: number;
  vy: number;
  radius: number;
  targetRadius: number;
  length: number;
  alpha: number;
  color: string;
  splashed: boolean;
}

interface Ripple {
  x: number;
  y: number;
  radius: number;
  maxRadius: number;
  alpha: number;
  color: string;
}

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  alpha: number;
  color: string;
  life: number;
  maxLife: number;
}

export const LiquidHoneyCanvas: React.FC<{ className?: string }> = ({ className = '' }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [mousePos, setMousePos] = useState({ x: 0.5, y: 0.5 });
  const [fps, setFps] = useState(60);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d', { alpha: true });
    if (!ctx) return;

    let animationFrameId: number;
    let width = 0;
    let height = 0;

    const handleResize = () => {
      if (!canvas || !containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = rect.width;
      height = rect.height;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.scale(dpr, dpr);
    };

    handleResize();
    window.addEventListener('resize', handleResize);

    const colors = [
      '#FF4C24', // Coral Red (withhoney signature)
      '#F44849', // Vibrant Red
      '#FFA726', // Warm Amber
      '#FFCA28', // Glowing Honey Gold
      '#FF7043', // Deep Coral
    ];

    const droplets: Droplet[] = [];
    const ripples: Ripple[] = [];
    const particles: Particle[] = [];

    // Spawns a viscous dripping honey droplet from top or honeycomb nodes
    const spawnDroplet = (x?: number, y: number = 0) => {
      const dropX = x ?? (width * 0.2 + Math.random() * width * 0.6);
      const color = colors[Math.floor(Math.random() * colors.length)];
      droplets.push({
        x: dropX,
        y: y,
        vy: 1.5 + Math.random() * 2.5,
        radius: 4 + Math.random() * 5,
        targetRadius: 4 + Math.random() * 5,
        length: 8 + Math.random() * 12,
        alpha: 0.85 + Math.random() * 0.15,
        color,
        splashed: false,
      });
    };

    // Pre-populate some droplets
    for (let i = 0; i < 5; i++) {
      spawnDroplet(undefined, Math.random() * height * 0.6);
    }

    let lastSpawn = 0;
    let angle = 0;
    let frameCount = 0;
    let lastTime = performance.now();

    const render = (time: number) => {
      // FPS measurement
      frameCount++;
      if (time - lastTime >= 1000) {
        setFps(Math.round((frameCount * 1000) / (time - lastTime)));
        frameCount = 0;
        lastTime = time;
      }

      ctx.clearRect(0, 0, width, height);

      angle += 0.015;

      // Spawn periodic drops
      if (time - lastSpawn > 350) {
        spawnDroplet();
        lastSpawn = time;
      }

      const centerX = width / 2;
      const centerY = height * 0.45;
      const tiltX = (mousePos.x - 0.5) * 35;
      const tiltY = (mousePos.y - 0.5) * 35;

      // 1. Draw glowing ambient aura behind honeycomb
      const radialGradient = ctx.createRadialGradient(
        centerX + tiltX * 0.5,
        centerY + tiltY * 0.5,
        10,
        centerX,
        centerY,
        width * 0.45
      );
      radialGradient.addColorStop(0, 'rgba(255, 76, 36, 0.25)');
      radialGradient.addColorStop(0.4, 'rgba(244, 72, 73, 0.12)');
      radialGradient.addColorStop(0.8, 'rgba(255, 167, 38, 0.04)');
      radialGradient.addColorStop(1, 'rgba(0, 0, 0, 0)');
      ctx.fillStyle = radialGradient;
      ctx.fillRect(0, 0, width, height);

      // 2. Draw 3D Honeycomb Hexagonal Matrix with Parallax
      const hexRadius = Math.min(width, height) * 0.28;
      const drawHex = (cx: number, cy: number, r: number, rotation: number, strokeColor: string, lineWidth: number, isDashed: boolean = false) => {
        ctx.save();
        ctx.translate(cx, cy);
        ctx.rotate(rotation);
        if (isDashed) {
          ctx.setLineDash([6, 6]);
        }
        ctx.beginPath();
        for (let i = 0; i < 6; i++) {
          const a = (i * Math.PI) / 3;
          const hx = r * Math.cos(a);
          const hy = r * Math.sin(a);
          if (i === 0) ctx.moveTo(hx, hy);
          else ctx.lineTo(hx, hy);
        }
        ctx.closePath();
        ctx.strokeStyle = strokeColor;
        ctx.lineWidth = lineWidth;
        ctx.stroke();
        ctx.restore();
      };

      // Outer rotating hexagon rings
      drawHex(centerX + tiltX, centerY + tiltY, hexRadius, angle * 0.6, 'rgba(255, 76, 36, 0.6)', 2);
      drawHex(centerX + tiltX * 0.7, centerY + tiltY * 0.7, hexRadius * 0.78, -angle * 0.8, 'rgba(255, 167, 38, 0.4)', 1.5, true);
      drawHex(centerX + tiltX * 0.4, centerY + tiltY * 0.4, hexRadius * 0.55, angle * 1.2, 'rgba(244, 72, 73, 0.7)', 1.5);

      // 3. Inner Pulsing Amber / Neon Honeycomb Cells
      const cellRadius = hexRadius * 0.24;
      const cellOffsets = [
        { dx: 0, dy: 0 },
        { dx: cellRadius * 1.6, dy: 0 },
        { dx: -cellRadius * 1.6, dy: 0 },
        { dx: cellRadius * 0.8, dy: cellRadius * 1.4 },
        { dx: -cellRadius * 0.8, dy: cellRadius * 1.4 },
        { dx: cellRadius * 0.8, dy: -cellRadius * 1.4 },
        { dx: -cellRadius * 0.8, dy: -cellRadius * 1.4 },
      ];

      cellOffsets.forEach((offset, idx) => {
        const cx = centerX + offset.dx + tiltX * 0.5;
        const cy = centerY + offset.dy + tiltY * 0.5;
        const pulse = 1 + Math.sin(angle * 2 + idx) * 0.08;
        const fillGlow = ctx.createRadialGradient(cx, cy, 2, cx, cy, cellRadius);
        fillGlow.addColorStop(0, 'rgba(255, 167, 38, 0.4)');
        fillGlow.addColorStop(0.7, 'rgba(255, 76, 36, 0.15)');
        fillGlow.addColorStop(1, 'rgba(15, 15, 15, 0.8)');

        ctx.save();
        ctx.fillStyle = fillGlow;
        ctx.beginPath();
        for (let i = 0; i < 6; i++) {
          const a = (i * Math.PI) / 3;
          const hx = cx + cellRadius * pulse * Math.cos(a);
          const hy = cy + cellRadius * pulse * Math.sin(a);
          if (i === 0) ctx.moveTo(hx, hy);
          else ctx.lineTo(hx, hy);
        }
        ctx.closePath();
        ctx.fill();
        ctx.strokeStyle = idx === 0 ? '#FF4C24' : 'rgba(255, 255, 255, 0.15)';
        ctx.lineWidth = idx === 0 ? 2 : 1;
        ctx.stroke();

        // Glowing center pip
        ctx.beginPath();
        ctx.arc(cx, cy, idx === 0 ? 5 : 2.5, 0, Math.PI * 2);
        ctx.fillStyle = idx === 0 ? '#FFFFFF' : '#FFCA28';
        ctx.shadowColor = '#FF4C24';
        ctx.shadowBlur = 12;
        ctx.fill();
        ctx.restore();
      });

      // 4. Update and Draw Viscous Dripping Honey Droplets
      for (let i = droplets.length - 1; i >= 0; i--) {
        const d = droplets[i];
        d.vy += 0.12; // Acceleration (gravity)
        d.y += d.vy;
        d.length = Math.min(28, d.vy * 4); // Stretch with speed

        // Draw tear-drop shaped viscous honey droplet
        ctx.save();
        ctx.shadowColor = d.color;
        ctx.shadowBlur = 15;
        ctx.fillStyle = d.color;
        ctx.globalAlpha = d.alpha;

        ctx.beginPath();
        ctx.moveTo(d.x - d.radius * 0.7, d.y - d.length);
        ctx.quadraticCurveTo(d.x - d.radius, d.y, d.x, d.y + d.radius);
        ctx.quadraticCurveTo(d.x + d.radius, d.y, d.x + d.radius * 0.7, d.y - d.length);
        ctx.quadraticCurveTo(d.x, d.y - d.length * 1.2, d.x - d.radius * 0.7, d.y - d.length);
        ctx.fill();

        // Specular highlight (wet liquid reflection)
        ctx.beginPath();
        ctx.arc(d.x - d.radius * 0.3, d.y - d.length * 0.2, d.radius * 0.3, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(255, 255, 255, 0.8)';
        ctx.fill();
        ctx.restore();

        // Droplet hits floor or boundary -> trigger splash ripple & micro-particles
        if (d.y > height - 15 && !d.splashed) {
          d.splashed = true;
          ripples.push({
            x: d.x,
            y: height - 10,
            radius: 2,
            maxRadius: 25 + Math.random() * 20,
            alpha: 0.9,
            color: d.color,
          });

          // Micro splash particles
          for (let p = 0; p < 8; p++) {
            const pAngle = -Math.PI * 0.15 - Math.random() * Math.PI * 0.7;
            const pSpeed = 1.5 + Math.random() * 3.5;
            particles.push({
              x: d.x,
              y: height - 12,
              vx: Math.cos(pAngle) * pSpeed,
              vy: Math.sin(pAngle) * pSpeed,
              size: 1.5 + Math.random() * 2.5,
              alpha: 1,
              color: d.color,
              life: 0,
              maxLife: 25 + Math.random() * 15,
            });
          }

          droplets.splice(i, 1);
        }
      }

      // 5. Update and Draw Expanding Splash Ripples
      for (let i = ripples.length - 1; i >= 0; i--) {
        const r = ripples[i];
        r.radius += 1.2;
        r.alpha -= 0.035;

        if (r.alpha <= 0) {
          ripples.splice(i, 1);
          continue;
        }

        ctx.save();
        ctx.beginPath();
        ctx.ellipse(r.x, r.y, r.radius, r.radius * 0.35, 0, 0, Math.PI * 2);
        ctx.strokeStyle = r.color;
        ctx.globalAlpha = r.alpha;
        ctx.lineWidth = 1.5;
        ctx.shadowColor = r.color;
        ctx.shadowBlur = 10;
        ctx.stroke();
        ctx.restore();
      }

      // 6. Update and Draw Splash Micro-Particles
      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.x += p.vx;
        p.vy += 0.18; // gravity
        p.y += p.vy;
        p.life++;
        p.alpha = 1 - p.life / p.maxLife;

        if (p.life >= p.maxLife || p.alpha <= 0) {
          particles.splice(i, 1);
          continue;
        }

        ctx.save();
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.globalAlpha = p.alpha;
        ctx.shadowColor = p.color;
        ctx.shadowBlur = 8;
        ctx.fill();
        ctx.restore();
      }

      // 7. Interactive Top Drip Surface Tension Filaments
      ctx.save();
      const filamentCount = 8;
      for (let i = 0; i < filamentCount; i++) {
        const fx = (width / (filamentCount + 1)) * (i + 1);
        const wave = Math.sin(angle * 1.5 + i * 1.2);
        const fHeight = 12 + wave * 8;
        const color = colors[i % colors.length];

        ctx.beginPath();
        ctx.moveTo(fx - 14, 0);
        ctx.quadraticCurveTo(fx, fHeight * 1.4, fx + 14, 0);
        ctx.fillStyle = color;
        ctx.globalAlpha = 0.7;
        ctx.shadowColor = color;
        ctx.shadowBlur = 12;
        ctx.fill();

        // Small pending droplet bead
        ctx.beginPath();
        ctx.arc(fx, fHeight + 3, 3 + Math.max(0, wave * 2), 0, Math.PI * 2);
        ctx.fillStyle = '#FFFFFF';
        ctx.fill();
      }
      ctx.restore();

      animationFrameId = requestAnimationFrame(render);
    };

    animationFrameId = requestAnimationFrame(render);

    const handleMouseMove = (e: MouseEvent) => {
      if (!canvas) return;
      const rect = canvas.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width;
      const y = (e.clientY - rect.top) / rect.height;
      setMousePos({ x, y });

      // Spawn interactive drop on quick movement
      if (Math.random() < 0.25) {
        spawnDroplet(e.clientX - rect.left, Math.max(0, e.clientY - rect.top - 20));
      }
    };

    const handleClick = (e: MouseEvent) => {
      if (!canvas) return;
      const rect = canvas.getBoundingClientRect();
      const clickX = e.clientX - rect.left;
      const clickY = e.clientY - rect.top;

      // Burst of droplets & ripples
      ripples.push({
        x: clickX,
        y: clickY,
        radius: 4,
        maxRadius: 60,
        alpha: 1,
        color: '#FF4C24',
      });

      for (let p = 0; p < 16; p++) {
        const pAngle = Math.random() * Math.PI * 2;
        const pSpeed = 2 + Math.random() * 5;
        particles.push({
          x: clickX,
          y: clickY,
          vx: Math.cos(pAngle) * pSpeed,
          vy: Math.sin(pAngle) * pSpeed,
          size: 2 + Math.random() * 3,
          alpha: 1,
          color: colors[p % colors.length],
          life: 0,
          maxLife: 30,
        });
      }
    };

    const element = containerRef.current;
    if (element) {
      element.addEventListener('mousemove', handleMouseMove);
      element.addEventListener('click', handleClick);
    }

    return () => {
      window.removeEventListener('resize', handleResize);
      if (element) {
        element.removeEventListener('mousemove', handleMouseMove);
        element.removeEventListener('click', handleClick);
      }
      cancelAnimationFrame(animationFrameId);
    };
  }, [mousePos.x, mousePos.y]);

  return (
    <div
      ref={containerRef}
      className={`relative w-full max-w-lg h-72 sm:h-96 mx-auto cursor-crosshair select-none flex items-center justify-center overflow-hidden rounded-2xl bg-black/40 border border-white/10 backdrop-blur-md shadow-2xl shadow-[#FF4C24]/10 ${className}`}
    >
      {/* Real-time HTML5 60FPS Fluid Honeycomb Canvas */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 w-full h-full pointer-events-none"
      />

      {/* Cyber Reticles & Corner HUD Targets */}
      <div className="absolute top-3 left-3 text-[10px] font-mono text-[#A8A8A8] flex items-center gap-2 pointer-events-none">
        <span className="w-2 h-2 rounded-full bg-[#FF4C24] animate-ping" />
        <span className="text-[#FF4C24] font-bold">DRIP_ENGINE // ACTIVE</span>
      </div>

      <div className="absolute top-3 right-3 text-[10px] font-mono text-[#666666] pointer-events-none">
        <span>FPS: {fps}</span>
      </div>

      <div className="absolute bottom-3 left-3 text-[9px] font-mono text-[#666666] tracking-widest pointer-events-none">
        <span>HEX_LATTICE // VISCOSITY: 1.42 Pa·s</span>
      </div>

      <div className="absolute bottom-3 right-3 text-[9px] font-mono text-[#FF4C24] uppercase border border-[#FF4C24]/40 px-2 py-0.5 rounded-full pointer-events-none">
        <span>CLICK / HOVER TO INTERACT</span>
      </div>

      {/* Futuristic Corner Brackets */}
      <div className="absolute top-0 left-0 w-3 h-3 border-t-2 border-l-2 border-[#FF4C24]" />
      <div className="absolute top-0 right-0 w-3 h-3 border-t-2 border-r-2 border-[#FF4C24]" />
      <div className="absolute bottom-0 left-0 w-3 h-3 border-b-2 border-l-2 border-[#FF4C24]" />
      <div className="absolute bottom-0 right-0 w-3 h-3 border-b-2 border-r-2 border-[#FF4C24]" />
    </div>
  );
};
