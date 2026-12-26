"use client";

import { useEffect, useRef } from "react";

/**
 * Hero backdrop: a quiet field of pale dots rolling like a wave along the bottom.
 * Dots lift and turn orange under the pointer. Pauses when off-screen.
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
          const size = Math.max(0.5, scale * 2 + lift * 1.6);
          if (lift > 0.02) {
            // Only the dots under the pointer pick up the accent colour
            ctx.fillStyle = `rgba(254, 67, 0, ${Math.min(1, 0.35 + lift)})`;
          } else {
            const alpha = Math.min(0.5, scale * (0.12 + crest * 0.42));
            ctx.fillStyle = `rgba(245, 243, 239, ${alpha})`;
          }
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
      className="absolute inset-0 w-full h-full [mask-image:linear-gradient(to_bottom,transparent_45%,#000_80%,#000_90%,transparent)]"
    />
  );
};

export default HeroCanvas;
