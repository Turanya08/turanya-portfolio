"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface IntroLoaderProps {
  onComplete: () => void;
}

const LETTERS = ["T", "U", "R", "A", "N", "Y", "A"];

export function IntroLoader({ onComplete }: IntroLoaderProps) {
  const [progress, setProgress] = useState(0);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReduced) {
      setVisible(false);
      onComplete();
      return;
    }

    const start = performance.now();
    const duration = 1750;
    let frame = 0;

    const tick = (now: number) => {
      const elapsed = now - start;
      const pct = Math.min(100, Math.round((elapsed / duration) * 100));
      setProgress(pct);
      if (pct < 100) {
        frame = requestAnimationFrame(tick);
      } else {
        setTimeout(() => {
          setVisible(false);
          onComplete();
        }, 280);
      }
    };

    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [onComplete]);

  const handleSkip = () => {
    setVisible(false);
    onComplete();
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="intro-loader"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.03 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center overflow-hidden bg-[#050506]"
          role="dialog"
          aria-label="Loading TURANYA portfolio"
        >
          {/* Ambient lime core bloom */}
          <motion.div
            initial={{ scale: 0.7, opacity: 0.15 }}
            animate={{ scale: 1.15, opacity: 0.4 }}
            transition={{ duration: 1.8, ease: "easeOut" }}
            className="pointer-events-none absolute h-[420px] w-[420px] rounded-full blur-[110px]"
            style={{
              background:
                "radial-gradient(circle, rgba(184,255,59,0.28) 0%, rgba(5,5,6,0) 70%)",
            }}
          />

          {/* Top bar */}
          <div className="absolute top-6 right-6 left-6 flex items-center justify-between text-xs font-mono tracking-[0.2em] text-[#8d9488] uppercase">
            <span>INITIALIZING UNIVERSE</span>
            <button
              type="button"
              onClick={handleSkip}
              className="rounded-full border border-white/15 px-4 py-1.5 text-[11px] text-[#f5f7f2] transition hover:border-[#B8FF3B] hover:text-[#B8FF3B] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B8FF3B]"
            >
              Skip Intro
            </button>
          </div>

          {/* Monumental letter stagger */}
          <div className="relative z-10 flex items-center gap-1 sm:gap-2.5">
            {LETTERS.map((letter, idx) => (
              <motion.span
                key={letter + idx}
                initial={{ opacity: 0, y: 42, filter: "blur(10px)" }}
                animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                transition={{
                  duration: 0.65,
                  delay: 0.08 + idx * 0.065,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="font-display text-5xl font-extrabold tracking-tight text-[#f5f7f2] sm:text-7xl md:text-8xl lg:text-9xl"
              >
                {letter}
              </motion.span>
            ))}
          </div>

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.55, duration: 0.5 }}
            className="mt-5 font-mono text-[11px] tracking-[0.32em] text-[#B8FF3B] uppercase sm:text-xs"
          >
            Student &nbsp;|&nbsp; Developer &nbsp;|&nbsp; Creative Thinker
          </motion.p>

          {/* Progress hairline */}
          <div className="relative z-10 mt-12 w-60 sm:w-72">
            <div className="h-[1px] w-full overflow-hidden bg-white/12">
              <motion.div
                className="h-full bg-[#B8FF3B] shadow-[0_0_16px_rgba(184,255,59,0.9)]"
                style={{ width: `${progress}%` }}
              />
            </div>
            <div className="mt-3 flex justify-between font-mono text-[11px] text-[#8d9488]">
              <span>SYS.READY</span>
              <span>{String(progress).padStart(3, "0")}%</span>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
