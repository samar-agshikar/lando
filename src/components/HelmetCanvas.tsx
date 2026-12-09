import React, { useEffect, useRef } from 'react';
import { HelmetItem } from '../data/siteData';

interface HelmetCanvasProps {
  helmet: HelmetItem;
  interactive?: boolean;
  locked?: boolean;
  compact?: boolean;
}

/**
 * High-performance interactive 3D-projected motorsport helmet visualizer.
 * Renders a spherical shell, contoured aero chin bar, recessed dark visor with
 * moving specular light sweep, and pattern-specific livery artwork (Discoball
 * chrome mosaic, Dark Glitter metallic flake, Porcelain florals, Fluro Blobs, etc.)
 * driven smoothly by drag/pointer rotation and ambient idle motion.
 */
export const HelmetCanvas: React.FC<HelmetCanvasProps> = ({
  helmet,
  interactive = true,
  locked = false,
  compact = false
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const rotRef = useRef({ yaw: -0.22, pitch: 0.06, targetYaw: -0.22, targetPitch: 0.06 });
  const dragRef = useRef({ active: false, lastX: 0, lastY: 0 });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let rafId = 0;
    let time = 0;

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = parent.clientWidth;
      const h = parent.clientHeight;
      canvas.width = Math.max(1, Math.floor(w * dpr));
      canvas.height = Math.max(1, Math.floor(h * dpr));
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    const ro = new ResizeObserver(resize);
    if (canvas.parentElement) ro.observe(canvas.parentElement);

    const drawPattern = (
      cx: number,
      cy: number,
      r: number,
      yaw: number,
      pitch: number,
      t: number
    ) => {
      const shiftX = yaw * r * 0.55;
      const shiftY = pitch * r * 0.45;

      if (helmet.pattern === 'discoball') {
        const step = compact ? 14 : 18;
        for (let y = -r; y <= r; y += step) {
          for (let x = -r; x <= r; x += step) {
            if (x * x + y * y > r * r) continue;
            const shimmer =
              Math.sin((x + shiftX) * 0.08 + t * 1.6) *
              Math.cos((y + shiftY) * 0.08 - t);
            const lum = Math.floor(175 + shimmer * 72);
            ctx.fillStyle =
              shimmer > 0.72
                ? helmet.secondaryColor
                : `rgb(${lum}, ${lum + 4}, ${Math.min(255, lum + 10)})`;
            ctx.fillRect(cx + x + (shiftX % step), cy + y, step - 2, step - 2);
          }
        }
        return;
      }

      if (helmet.pattern === 'dark-glitter') {
        for (let i = 0; i < (compact ? 70 : 140); i++) {
          const angle = i * 2.39996;
          const dist = Math.sqrt(i / (compact ? 70 : 140)) * r * 0.96;
          const px = cx + Math.cos(angle + yaw * 0.6) * dist;
          const py = cy + Math.sin(angle + pitch * 0.6) * dist;
          const pulse = (Math.sin(t * 2.4 + i) + 1) * 0.5;
          ctx.fillStyle =
            i % 5 === 0
              ? `rgba(210, 255, 0, ${0.35 + pulse * 0.65})`
              : `rgba(244, 244, 237, ${0.15 + pulse * 0.45})`;
          ctx.beginPath();
          ctx.arc(px, py, i % 7 === 0 ? 2.2 : 1.2, 0, Math.PI * 2);
          ctx.fill();
        }
        // Signature lime speed stripe
        ctx.strokeStyle = helmet.accentColor;
        ctx.lineWidth = compact ? 6 : 11;
        ctx.beginPath();
        ctx.arc(cx + shiftX * 0.35, cy - r * 0.12, r * 0.86, Math.PI * 1.15, Math.PI * 1.85);
        ctx.stroke();
        return;
      }

      if (helmet.pattern === 'porcelain') {
        ctx.strokeStyle = helmet.accentColor;
        ctx.lineWidth = compact ? 2 : 3;
        for (let i = 0; i < 6; i++) {
          const ox = cx + shiftX * 0.4 + Math.cos(i * 1.1) * r * 0.48;
          const oy = cy + shiftY * 0.4 + Math.sin(i * 1.3) * r * 0.42;
          ctx.beginPath();
          ctx.ellipse(ox, oy, r * 0.22, r * 0.11, i * 0.7, 0, Math.PI * 2);
          ctx.stroke();
        }
        ctx.strokeStyle = helmet.secondaryColor;
        ctx.lineWidth = compact ? 3 : 5;
        ctx.beginPath();
        ctx.moveTo(cx - r, cy + r * 0.38);
        ctx.quadraticCurveTo(cx + shiftX, cy + r * 0.15, cx + r, cy + r * 0.38);
        ctx.stroke();
        return;
      }

      if (helmet.pattern === 'japan') {
        ctx.fillStyle = helmet.accentColor;
        ctx.beginPath();
        ctx.arc(cx + shiftX * 0.45, cy - r * 0.32, r * 0.28, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = helmet.secondaryColor;
        ctx.lineWidth = compact ? 2 : 3;
        for (let k = 0; k < 4; k++) {
          ctx.beginPath();
          ctx.arc(cx + shiftX * 0.3, cy + r * 0.2 + k * 14, r * 0.75, Math.PI * 1.1, Math.PI * 1.9);
          ctx.stroke();
        }
        return;
      }

      if (helmet.pattern === 'gif-pixel') {
        const size = compact ? 16 : 22;
        for (let i = -3; i <= 3; i++) {
          ctx.fillStyle = i % 2 === 0 ? helmet.accentColor : helmet.secondaryColor;
          ctx.fillRect(cx + shiftX * 0.5 + i * size * 1.25, cy - r * 0.55 + Math.abs(i) * 8, size, size);
        }
        return;
      }

      // Default: signature Lando Norris organic Fluro Blob / Contour livery
      ctx.fillStyle = helmet.accentColor;
      const blobs = [
        { x: -0.45, y: -0.42, rx: 0.42, ry: 0.28, a: -0.35 },
        { x: 0.42, y: -0.35, rx: 0.36, ry: 0.25, a: 0.4 },
        { x: -0.52, y: 0.38, rx: 0.38, ry: 0.24, a: 0.25 },
        { x: 0.46, y: 0.42, rx: 0.35, ry: 0.26, a: -0.3 }
      ];
      blobs.forEach((b) => {
        ctx.beginPath();
        ctx.ellipse(
          cx + b.x * r + shiftX * 0.45,
          cy + b.y * r + shiftY * 0.35,
          b.rx * r,
          b.ry * r,
          b.a,
          0,
          Math.PI * 2
        );
        ctx.fill();
      });

      // Topographic contour ring
      ctx.strokeStyle = helmet.secondaryColor;
      ctx.lineWidth = compact ? 2 : 3.2;
      ctx.beginPath();
      ctx.ellipse(
        cx + shiftX * 0.3,
        cy - r * 0.25 + shiftY * 0.25,
        r * 0.66,
        r * 0.38,
        -0.18,
        0,
        Math.PI * 2
      );
      ctx.stroke();
    };

    const render = () => {
      time += 0.016;
      const w = canvas.clientWidth;
      const h = canvas.clientHeight;
      ctx.clearRect(0, 0, w, h);

      if (!dragRef.current.active && !locked) {
        rotRef.current.targetYaw = Math.sin(time * 0.65) * 0.32;
        rotRef.current.targetPitch = Math.cos(time * 0.5) * 0.08;
      }

      rotRef.current.yaw += (rotRef.current.targetYaw - rotRef.current.yaw) * 0.08;
      rotRef.current.pitch += (rotRef.current.targetPitch - rotRef.current.pitch) * 0.08;

      const { yaw, pitch } = rotRef.current;
      const cx = w / 2;
      const cy = h / 2 + (compact ? 4 : 8);
      const r = Math.min(w, h) * (compact ? 0.37 : 0.33);

      // Subtle calibration ring behind helmet
      if (!compact) {
        ctx.save();
        ctx.strokeStyle = 'rgba(210, 255, 0, 0.22)';
        ctx.lineWidth = 1;
        ctx.setLineDash([4, 6]);
        ctx.beginPath();
        ctx.arc(cx, cy, r * 1.24, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();
      }

      // Main helmet outer shell silhouette (aerodynamic teardrop profile)
      ctx.save();
      ctx.beginPath();
      ctx.moveTo(cx - r * 0.92, cy + r * 0.22);
      ctx.bezierCurveTo(
        cx - r * 1.04,
        cy - r * 0.72,
        cx - r * 0.35,
        cy - r * 1.05,
        cx + r * 0.14,
        cy - r * 1.02
      );
      ctx.bezierCurveTo(
        cx + r * 0.85,
        cy - r * 0.98,
        cx + r * 1.05,
        cy - r * 0.24,
        cx + r * 0.98,
        cy + r * 0.36
      );
      ctx.bezierCurveTo(
        cx + r * 0.94,
        cy + r * 0.74,
        cx + r * 0.52,
        cy + r * 0.88,
        cx + r * 0.05,
        cy + r * 0.86
      );
      ctx.bezierCurveTo(
        cx - r * 0.54,
        cy + r * 0.84,
        cx - r * 0.86,
        cy + r * 0.62,
        cx - r * 0.92,
        cy + r * 0.22
      );
      ctx.closePath();

      ctx.fillStyle = helmet.baseColor;
      ctx.fill();
      ctx.clip();

      // Livery graphic inside clipped shell
      drawPattern(cx, cy, r, yaw, pitch, time);

      // Sculptural spherical lighting gradient
      const shadeGrad = ctx.createRadialGradient(
        cx - r * 0.35 + yaw * r * 0.25,
        cy - r * 0.45 + pitch * r * 0.25,
        r * 0.08,
        cx,
        cy,
        r * 1.2
      );
      shadeGrad.addColorStop(0, 'rgba(255, 255, 255, 0.28)');
      shadeGrad.addColorStop(0.55, 'rgba(0, 0, 0, 0.04)');
      shadeGrad.addColorStop(1, 'rgba(0, 0, 0, 0.58)');
      ctx.fillStyle = shadeGrad;
      ctx.fillRect(cx - r * 1.2, cy - r * 1.2, r * 2.4, r * 2.4);

      // Visor recessed viewport (moves with yaw & pitch for 3D depth)
      const vx = cx + r * 0.16 + yaw * r * 0.48;
      const vy = cy - r * 0.04 + pitch * r * 0.34;
      const vw = r * 1.12;
      const vh = r * 0.44;

      ctx.save();
      ctx.beginPath();
      ctx.moveTo(vx - vw * 0.48, vy - vh * 0.46);
      ctx.quadraticCurveTo(vx + vw * 0.06, vy - vh * 0.62, vx + vw * 0.52, vy - vh * 0.32);
      ctx.quadraticCurveTo(vx + vw * 0.55, vy + vh * 0.24, vx + vw * 0.32, vy + vh * 0.46);
      ctx.quadraticCurveTo(vx - vw * 0.1, vy + vh * 0.56, vx - vw * 0.48, vy + vh * 0.34);
      ctx.closePath();

      const visorGrad = ctx.createLinearGradient(vx - vw * 0.5, vy - vh * 0.5, vx + vw * 0.5, vy + vh * 0.5);
      visorGrad.addColorStop(0, '#090a09');
      visorGrad.addColorStop(0.45, helmet.visorTint);
      visorGrad.addColorStop(0.62, 'rgba(210, 255, 0, 0.32)');
      visorGrad.addColorStop(1, '#070807');
      ctx.fillStyle = visorGrad;
      ctx.fill();

      // Visor specular light sweep
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.42)';
      ctx.lineWidth = compact ? 2 : 3.2;
      ctx.beginPath();
      ctx.moveTo(vx - vw * 0.32, vy - vh * 0.28);
      ctx.quadraticCurveTo(vx + vw * 0.05, vy - vh * 0.38, vx + vw * 0.34, vy - vh * 0.16);
      ctx.stroke();

      // Visor trim & tear-off pivot bolt
      ctx.strokeStyle = '#111111';
      ctx.lineWidth = compact ? 3 : 5;
      ctx.stroke();
      ctx.restore();

      // Visor Zylon top strip (LN4 branding bar)
      ctx.fillStyle = '#111111';
      ctx.beginPath();
      ctx.roundRect(vx - vw * 0.44, vy - vh * 0.64, vw * 0.88, vh * 0.22, 4);
      ctx.fill();

      ctx.fillStyle = '#D2FF00';
      ctx.font = `700 ${Math.max(8, Math.round(r * 0.11))}px "Mona Sans", sans-serif`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('LN // MCLAREN', vx + vw * 0.02, vy - vh * 0.52);

      // Aero chin vent
      ctx.fillStyle = 'rgba(17, 17, 17, 0.72)';
      ctx.beginPath();
      ctx.roundRect(vx - vw * 0.12, vy + vh * 0.7, vw * 0.42, vh * 0.16, 4);
      ctx.fill();

      ctx.restore();

      // Outer crisp rim highlight
      ctx.save();
      ctx.strokeStyle = 'rgba(244, 244, 237, 0.22)';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(cx - r * 0.92, cy + r * 0.22);
      ctx.bezierCurveTo(
        cx - r * 1.04,
        cy - r * 0.72,
        cx - r * 0.35,
        cy - r * 1.05,
        cx + r * 0.14,
        cy - r * 1.02
      );
      ctx.bezierCurveTo(
        cx + r * 0.85,
        cy - r * 0.98,
        cx + r * 1.05,
        cy - r * 0.24,
        cx + r * 0.98,
        cy + r * 0.36
      );
      ctx.bezierCurveTo(
        cx + r * 0.94,
        cy + r * 0.74,
        cx + r * 0.52,
        cy + r * 0.88,
        cx + r * 0.05,
        cy + r * 0.86
      );
      ctx.bezierCurveTo(
        cx - r * 0.54,
        cy + r * 0.84,
        cx - r * 0.86,
        cy + r * 0.62,
        cx - r * 0.92,
        cy + r * 0.22
      );
      ctx.closePath();
      ctx.stroke();
      ctx.restore();

      rafId = window.requestAnimationFrame(render);
    };

    rafId = window.requestAnimationFrame(render);
    return () => {
      window.cancelAnimationFrame(rafId);
      ro.disconnect();
    };
  }, [helmet, locked, compact]);

  const handlePointerDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!interactive) return;
    dragRef.current = { active: true, lastX: e.clientX, lastY: e.clientY };
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!interactive) return;
    if (dragRef.current.active) {
      const dx = e.clientX - dragRef.current.lastX;
      const dy = e.clientY - dragRef.current.lastY;
      dragRef.current.lastX = e.clientX;
      dragRef.current.lastY = e.clientY;
      rotRef.current.targetYaw = Math.max(-0.85, Math.min(0.85, rotRef.current.targetYaw + dx * 0.008));
      rotRef.current.targetPitch = Math.max(-0.42, Math.min(0.42, rotRef.current.targetPitch + dy * 0.006));
    } else if (locked) {
      const rect = e.currentTarget.getBoundingClientRect();
      const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 1.25;
      const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 0.65;
      rotRef.current.targetYaw = nx;
      rotRef.current.targetPitch = ny;
    }
  };

  const handlePointerUp = () => {
    dragRef.current.active = false;
  };

  return (
    <canvas
      ref={canvasRef}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerCancel={handlePointerUp}
      style={{
        width: '100%',
        height: '100%',
        touchAction: locked ? 'none' : 'pan-y',
        cursor: interactive ? 'grab' : 'default'
      }}
      data-cursor={interactive ? (locked ? 'DRAG 360' : 'INSPECT') : undefined}
    />
  );
};
