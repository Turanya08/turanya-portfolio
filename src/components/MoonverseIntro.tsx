"use client";

import { useEffect, useState, useCallback, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface MoonverseIntroProps {
  onComplete: () => void;
}

export function MoonverseIntro({ onComplete }: MoonverseIntroProps) {
  const [visible, setVisible] = useState(true);
  const [progress, setProgress] = useState(0);
  const touchStartY = useRef<number | null>(null);
  const completingRef = useRef(false);

  const finishIntro = useCallback(() => {
    if (completingRef.current) return;
    completingRef.current = true;
    setVisible(false);
    document.body.style.overflow = "";
    window.scrollTo({ top: 0, behavior: "auto" });
    setTimeout(() => {
      onComplete();
    }, 600);
  }, [onComplete]);

  // Honor reduced-motion preference immediately
  useEffect(() => {
    const mqMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (mqMotion.matches) {
      setVisible(false);
      onComplete();
    }
  }, [onComplete]);

  // Smooth scroll-to-enter handling (mouse wheel, trackpad, touch swipe, keyboard)
  useEffect(() => {
    if (!visible) return;
    document.body.style.overflow = "hidden";

    const advance = (delta: number) => {
      setProgress((prev) => {
        const next = Math.min(1, Math.max(0, prev + delta));
        if (next >= 1) {
          finishIntro();
        }
        return next;
      });
    };

    const onWheel = (e: WheelEvent) => {
      e.preventDefault();
      // Responsive to both subtle trackpad scrolls and mouse wheel notches
      advance(e.deltaY * 0.0022);
    };

    const onTouchStart = (e: TouchEvent) => {
      touchStartY.current = e.touches[0]?.clientY ?? null;
    };

    const onTouchMove = (e: TouchEvent) => {
      if (touchStartY.current === null) return;
      const currentY = e.touches[0]?.clientY ?? touchStartY.current;
      const diff = touchStartY.current - currentY;
      touchStartY.current = currentY;
      if (Math.abs(diff) > 1) {
        e.preventDefault();
        advance(diff * 0.0045);
      }
    };

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        finishIntro();
      } else if (
        e.key === "ArrowDown" ||
        e.key === " " ||
        e.key === "PageDown"
      ) {
        e.preventDefault();
        advance(0.34);
      }
    };

    window.addEventListener("wheel", onWheel, { passive: false });
    window.addEventListener("touchstart", onTouchStart, { passive: true });
    window.addEventListener("touchmove", onTouchMove, { passive: false });
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("wheel", onWheel);
      window.removeEventListener("touchstart", onTouchStart);
      window.removeEventListener("touchmove", onTouchMove);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [visible, finishIntro]);

  // Smooth eased motion derived from scroll progress
  const bgOpacity = Math.max(0, 1 - progress * 0.95);
  const bgTranslateY = -progress * 48;
  const textOpacity = Math.max(0, 1 - progress * 1.18);
  const textTranslateY = -progress * 72;

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="moon-entry-screen"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-[100] flex items-center justify-center overflow-hidden bg-[#050608]"
          role="dialog"
          aria-modal="true"
          aria-label="TURANYA entry screen"
        >
          {/* Full-screen natural Moon photograph */}
          <div
            aria-hidden="true"
            className="absolute inset-0 will-change-transform"
            style={{
              opacity: bgOpacity,
              transform: `translate3d(0, ${bgTranslateY}px, 0) scale(${1 + progress * 0.04})`,
              transition: "opacity 0.08s linear, transform 0.08s linear",
            }}
          >
            <img
              src="/moon.jpg"
              alt=""
              fetchPriority="high"
              className="h-full w-full object-cover object-center select-none"
              draggable={false}
            />
            {/* Very subtle dark scrim solely for crisp text readability */}
            <div
              className="absolute inset-0"
              style={{
                background:
                  "linear-gradient(to bottom, rgba(5,6,10,0.28) 0%, rgba(5,6,10,0.22) 50%, rgba(5,6,10,0.44) 100%)",
              }}
            />
          </div>

          {/* Understated Skip Intro button (top-right) */}
          <button
            type="button"
            onClick={finishIntro}
            className="fixed top-6 right-6 z-20 rounded-full border border-white/22 bg-black/30 px-4 py-1.5 font-mono text-[10px] tracking-[0.22em] text-[#faf9f5]/90 uppercase backdrop-blur-sm transition hover:border-white/55 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B8FF3B] sm:top-8 sm:right-8"
          >
            Skip Intro
          </button>

          {/* Centered minimal TURANYA heading & scroll cue */}
          <div
            className="relative z-10 flex flex-col items-center px-6 text-center will-change-transform"
            style={{
              opacity: textOpacity,
              transform: `translate3d(0, ${textTranslateY}px, 0)`,
              transition: "opacity 0.08s linear, transform 0.08s linear",
            }}
          >
            <motion.h1
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
              className="font-display text-6xl font-extrabold tracking-[0.14em] text-[#faf9f5] sm:text-8xl md:text-[7.5rem] lg:text-[9rem]"
              style={{
                textShadow: "0 10px 44px rgba(0, 0, 0, 0.58)",
              }}
            >
              TURANYA
            </motion.h1>

            <motion.button
              type="button"
              onClick={finishIntro}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.45, duration: 0.7 }}
              className="mt-5 font-mono text-[11px] tracking-[0.3em] text-[#faf9f5]/85 uppercase transition hover:text-[#B8FF3B] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B8FF3B] sm:text-xs"
            >
              Scroll to explore ↓
            </motion.button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
