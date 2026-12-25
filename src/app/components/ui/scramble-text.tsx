"use client";

import { useEffect, useRef } from "react";

const GLYPHS = "!<>-_\\/[]{}=+*^?#01";

/** Cycles through phrases; each change decodes through random glyphs. */
const ScrambleText = ({ phrases, interval = 2800, className }: { phrases: string[]; interval?: number; className?: string }) => {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let index = 0;
    let frame = 0;
    let raf = 0;
    let timer: ReturnType<typeof setTimeout>;
    let queue: { from: string; to: string; start: number; end: number; char?: string }[] = [];

    const update = () => {
      let output = "";
      let complete = 0;
      for (const item of queue) {
        if (frame >= item.end) {
          complete++;
          output += item.to;
        } else if (frame >= item.start) {
          if (!item.char || Math.random() < 0.28) {
            item.char = GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
          }
          output += item.char;
        } else {
          output += item.from;
        }
      }
      el.textContent = output;
      if (complete === queue.length) {
        timer = setTimeout(next, interval);
      } else {
        frame++;
        raf = requestAnimationFrame(update);
      }
    };

    const next = () => {
      const oldText = phrases[index];
      index = (index + 1) % phrases.length;
      const newText = phrases[index];
      const length = Math.max(oldText.length, newText.length);
      queue = [];
      for (let i = 0; i < length; i++) {
        const start = Math.floor(Math.random() * 24);
        const end = start + Math.floor(Math.random() * 24) + 8;
        queue.push({ from: oldText[i] || "", to: newText[i] || "", start, end });
      }
      frame = 0;
      cancelAnimationFrame(raf);
      update();
    };

    timer = setTimeout(next, interval);
    return () => {
      clearTimeout(timer);
      cancelAnimationFrame(raf);
    };
  }, [phrases, interval]);

  return (
    <span ref={ref} className={className}>
      {phrases[0]}
    </span>
  );
};

export default ScrambleText;
