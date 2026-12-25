"use client";

import { useEffect, useRef } from "react";

/**
 * Hero backdrop: a 3D field of dots rolling like a wave toward the viewer.
 * Dots lift and brighten near the pointer. Pauses when off-screen.
 */
const HeroCanvas = () => {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const COLS = 64;
    const ROWS = 30;
    let w = 0;
    let h = 0;
    let raf = 0;
    let visible = true;
    let t = 0;
    const mouse = { x: -9999, y: -9999 };

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const rect = canvas.getBoundingClientRect();
      w = rect.width;
      h = rect.height;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const draw = () => {
      ctx.clearRect(0, 0, w, h);
      const horizon = h * 0.38;
      const planeY = h * 0.62;
      const fov = 420;
      const spread = Math.max(w, 900) * 2.1;

      for (let z = ROWS - 1; z >= 0; z--) {
        const pz = z * 48 + 30;
        const scale = fov / (fov + pz);
        for (let x = 0; x < COLS; x++) {
          const px = (x / (COLS - 1) - 0.5) * spread;
          const wave =
            Math.sin(px * 0.0042 + t) * 42 +
            Math.cos(pz * 0.011 + t * 1.3) * 30 +
            Math.sin((px + pz) * 0.003 + t * 0.7) * 24;
          const sx = w / 2 + px * scale;
          let sy = horizon + (planeY + wave) * scale;
          if (sx < -10 || sx > w + 10) continue;

          let lift = 0;
          const dx = sx - mouse.x;
          const dy = sy - mouse.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 170) {
            lift = 1 - dist / 170;
            sy -= lift * 34 * scale * 1.6;
          }

          const crest = (wave + 96) / 192; // 0..1
          const alpha = Math.min(1, scale * (0.35 + crest * 0.75) + lift * 0.6);
          const size = Math.max(0.6, scale * 2.6 + lift * 2.2);
          // Orange in the troughs, warming to near-white on the crests and under the pointer
          const g = Math.round(67 + (crest * 0.55 + lift * 0.6) * 150);
          const b = Math.round((crest * 0.35 + lift * 0.6) * 170);
          ctx.fillStyle = `rgba(254, ${Math.min(g, 235)}, ${Math.min(b, 200)}, ${alpha})`;
          ctx.beginPath();
          ctx.arc(sx, sy, size, 0, Math.PI * 2);
          ctx.fill();
        }
      }
    };

    const loop = () => {
      if (visible) {
        t += 0.012;
        draw();
      }
      raf = requestAnimationFrame(loop);
    };

    const onMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      mouse.x = e.clientX - rect.left;
      mouse.y = e.clientY - rect.top;
    };
    const onLeave = () => {
      mouse.x = -9999;
      mouse.y = -9999;
    };

    resize();
    draw();
    const ro = new ResizeObserver(() => {
      resize();
      draw();
    });
    ro.observe(canvas);
    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
    });
    io.observe(canvas);

    if (!reduce) {
      raf = requestAnimationFrame(loop);
      window.addEventListener("mousemove", onMove, { passive: true });
      document.documentElement.addEventListener("mouseleave", onLeave);
    }

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      window.removeEventListener("mousemove", onMove);
      document.documentElement.removeEventListener("mouseleave", onLeave);
    };
  }, []);

  return (
    <canvas
      ref={ref}
      aria-hidden
      className="absolute inset-0 w-full h-full [mask-image:linear-gradient(to_bottom,transparent_22%,#000_60%,#000_88%,transparent)]"
    />
  );
};

export default HeroCanvas;
