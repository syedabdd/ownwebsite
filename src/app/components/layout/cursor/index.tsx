"use client";

import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

type CursorMode = "default" | "hover" | "view";

const INTERACTIVE = "a, button, [role='button'], input, textarea, select, label";

const CustomCursor = () => {
  const [enabled, setEnabled] = useState(false);
  const [mode, setMode] = useState<CursorMode>("default");
  const [visible, setVisible] = useState(false);
  const [pressed, setPressed] = useState(false);

  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  // The ring trails the dot on a spring; the glow trails more slowly still
  const ringX = useSpring(x, { stiffness: 260, damping: 26, mass: 0.5 });
  const ringY = useSpring(y, { stiffness: 260, damping: 26, mass: 0.5 });
  const glowX = useSpring(x, { stiffness: 60, damping: 20, mass: 0.8 });
  const glowY = useSpring(y, { stiffness: 60, damping: 20, mass: 0.8 });

  useEffect(() => {
    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)");
    if (!finePointer.matches) return;

    setEnabled(true);
    document.documentElement.classList.add("has-custom-cursor");

    const onMove = (e: MouseEvent) => {
      x.set(e.clientX);
      y.set(e.clientY);
      setVisible(true);
    };

    const onOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      if (!target?.closest) return;
      if (target.closest("[data-cursor='view']")) setMode("view");
      else if (target.closest(INTERACTIVE)) setMode("hover");
      else setMode("default");
    };

    const onLeave = () => setVisible(false);
    const onDown = () => setPressed(true);
    const onUp = () => setPressed(false);

    window.addEventListener("mousemove", onMove, { passive: true });
    document.addEventListener("mouseover", onOver, { passive: true });
    document.documentElement.addEventListener("mouseleave", onLeave);
    window.addEventListener("mousedown", onDown);
    window.addEventListener("mouseup", onUp);

    return () => {
      document.documentElement.classList.remove("has-custom-cursor");
      window.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseover", onOver);
      document.documentElement.removeEventListener("mouseleave", onLeave);
      window.removeEventListener("mousedown", onDown);
      window.removeEventListener("mouseup", onUp);
    };
  }, [x, y]);

  if (!enabled) return null;

  const ringScale = (mode === "view" ? 2.3 : mode === "hover" ? 1.6 : 1) * (pressed ? 0.85 : 1);

  return (
    <>
      <motion.div
        className="cursor-glow"
        style={{ x: glowX, y: glowY }}
        animate={{ opacity: visible ? 1 : 0 }}
        transition={{ duration: 0.6 }}
      />
      <motion.div
        className="cursor-dot"
        style={{ x, y }}
        animate={{ opacity: visible ? 1 : 0, scale: mode === "default" ? 1 : 0 }}
        transition={{ duration: 0.25 }}
      />
      <motion.div className="cursor-ring" style={{ x: ringX, y: ringY }}>
        <motion.div
          className="cursor-ring-inner"
          animate={{
            scale: ringScale,
            opacity: visible ? 1 : 0,
            backgroundColor:
              mode === "view" ? "rgba(254,67,0,1)" : mode === "hover" ? "rgba(254,67,0,0.18)" : "rgba(254,67,0,0)",
          }}
          transition={{ type: "spring", stiffness: 300, damping: 24 }}
        >
          <motion.span
            animate={{ opacity: mode === "view" ? 1 : 0, scale: mode === "view" ? 0.48 : 0.2 }}
            transition={{ duration: 0.2 }}
          >
            View
          </motion.span>
        </motion.div>
      </motion.div>
    </>
  );
};

export default CustomCursor;
