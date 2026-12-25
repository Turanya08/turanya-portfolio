"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";
import {
  ArrowDownRight,
  Terminal,
  Trophy,
  Mail,
  Copy,
  Check,
} from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { PROFILE } from "@/data/portfolio";

gsap.registerPlugin(ScrollTrigger);

export function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const [copied, setCopied] = useState(false);

  const EMAIL = "turanya.26370@nst.rishihood.edu.in";

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  // Subtle cursor parallax for the portrait cutout
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const px = useSpring(rawX, { stiffness: 110, damping: 24, mass: 0.6 });
  const py = useSpring(rawY, { stiffness: 110, damping: 24, mass: 0.6 });

  const bgX = useSpring(useMotionValue(0), { stiffness: 80, damping: 28 });
  const bgY = useSpring(useMotionValue(0), { stiffness: 80, damping: 28 });

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const handleMove = (e: MouseEvent) => {
      if (prefersReduced) return;
      const nx = (e.clientX / window.innerWidth - 0.5) * 2;
      const ny = (e.clientY / window.innerHeight - 0.5) * 2;
      rawX.set(nx * 14);
      rawY.set(ny * 10);
      bgX.set(nx * -18);
      bgY.set(ny * -14);
    };

    window.addEventListener("mousemove", handleMove, { passive: true });

    const ctx = gsap.context(() => {
      if (!prefersReduced && textRef.current) {
        gsap.to(textRef.current, {
          y: -48,
          opacity: 0.25,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top top",
            end: "bottom top",
            scrub: true,
          },
        });
      }
    }, sectionRef);

    return () => {
      window.removeEventListener("mousemove", handleMove);
      ctx.revert();
    };
  }, [rawX, rawY, bgX, bgY]);

  return (
    <section
      id="hero"
      ref={sectionRef}
      className="relative flex min-h-screen w-full items-center overflow-hidden bg-void pt-24 pb-0 lg:pt-20"
    >
      {/* Background luxury grid & cinematic lighting */}
      <div className="bg-luxury-grid pointer-events-none absolute inset-0 opacity-50" />
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 52% 58% at 72% 48%, rgba(184,255,59,0.14) 0%, rgba(5,5,6,0) 68%), radial-gradient(circle at 14% 85%, rgba(20,30,14,0.42) 0%, rgba(5,5,6,0) 52%)",
        }}
      />

      <div className="relative z-10 mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-8 lg:px-8">
        {/* Left editorial typography */}
        <div ref={textRef} className="pb-6 pt-4 lg:col-span-6 lg:pb-16 lg:pt-0">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.12 }}
            className="mb-6 inline-flex max-w-full flex-wrap items-center gap-2 rounded-full border border-[#B8FF3B]/30 bg-[#B8FF3B]/8 px-4 py-1.5 font-mono text-[10px] tracking-[0.16em] text-[#B8FF3B] uppercase sm:text-[11px]"
          >
            <span className="h-1.5 w-1.5 shrink-0 animate-pulse rounded-full bg-[#B8FF3B]" />
            <span>{PROFILE.tagline}</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="font-display text-5xl leading-[0.95] font-extrabold tracking-tight text-[#f5f7f2] sm:text-7xl xl:text-[5.5rem]"
          >
            {PROFILE.brand}
            <span className="text-[#B8FF3B] text-lime-glow">.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.34 }}
            className="mt-5 max-w-xl text-xl leading-snug font-medium text-[#e4e9df] sm:text-2xl"
          >
            {PROFILE.heroHeadline}
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.44 }}
            className="mt-4 max-w-lg text-sm leading-relaxed text-[#9ca397] sm:text-base"
          >
            {PROFILE.heroSubcopy}
          </motion.p>

          {/* Action buttons */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.54 }}
            className="mt-9 flex flex-wrap items-center gap-3.5"
          >
            <a
              href="#projects"
              className="group inline-flex items-center gap-2 rounded-full bg-[#B8FF3B] px-6 py-3 text-sm font-bold text-[#050506] shadow-[0_0_32px_rgba(184,255,59,0.28)] transition hover:bg-[#d7ff82] hover:shadow-[0_0_44px_rgba(184,255,59,0.48)]"
            >
              Explore Projects
              <ArrowDownRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
            </a>
            <a
              href="#achievements"
              className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.03] px-5 py-3 text-sm font-medium text-[#f5f7f2] backdrop-blur-md transition hover:border-[#B8FF3B]/55 hover:text-[#B8FF3B]"
            >
              <Trophy className="h-4 w-4" />
              Achievements
            </a>
            <a
              href="#ide"
              className="inline-flex items-center gap-2 rounded-full border border-white/10 px-4 py-3 font-mono text-xs text-[#b5bbb0] transition hover:border-white/30 hover:text-[#f5f7f2]"
            >
              <Terminal className="h-3.5 w-3.5 text-[#B8FF3B]" />
              Open IDE
            </a>
          </motion.div>

          {/* Subtle metadata row */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.68 }}
            className="mt-12 flex flex-wrap items-center gap-x-8 gap-y-3 border-t border-white/8 pt-6 font-mono text-[11px] tracking-[0.14em] text-[#7f867b] uppercase"
          >
            <div>
              <span className="text-[#B8FF3B]">DEGREE</span> &nbsp;B.Tech CSE &amp; AI
            </div>
            <div>
              <span className="text-[#B8FF3B]">INSTITUTE</span> &nbsp;Newton School of Technology, Rishihood University
            </div>
            <div className="flex w-full flex-wrap items-center gap-2.5 normal-case tracking-normal sm:w-auto">
              <a
                href={`mailto:${EMAIL}`}
                className="group inline-flex items-center gap-2 rounded-full border border-white/12 bg-white/[0.03] px-3.5 py-1.5 font-mono text-[11px] text-[#e4e9df] transition hover:border-[#B8FF3B]/60 hover:bg-[#B8FF3B]/10 hover:text-[#B8FF3B] sm:text-xs"
              >
                <Mail className="h-3.5 w-3.5 shrink-0 text-[#B8FF3B]" />
                <span className="break-all">{EMAIL}</span>
              </a>
              <button
                type="button"
                onClick={handleCopyEmail}
                aria-label={copied ? "Email copied" : "Copy email address"}
                className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.02] px-3 py-1.5 font-mono text-[10px] tracking-[0.12em] text-[#aeb5a9] uppercase transition hover:border-[#B8FF3B]/55 hover:text-[#B8FF3B]"
              >
                {copied ? (
                  <>
                    <Check className="h-3 w-3 text-[#B8FF3B]" />
                    Copied
                  </>
                ) : (
                  <>
                    <Copy className="h-3 w-3" />
                    Copy Email
                  </>
                )}
              </button>
            </div>
          </motion.div>
        </div>

        {/* Right editorial portrait cutout emerging from the dark canvas */}
        <motion.div
          initial={{ opacity: 0, y: 26, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.95, delay: 0.28, ease: [0.22, 1, 0.36, 1] }}
          className="relative flex items-end justify-center self-end lg:col-span-6 lg:justify-end"
        >
          <div className="relative flex w-full max-w-[540px] items-end justify-center pt-6 lg:max-w-[600px]">
            {/* Restrained neon-lime ambient halo behind portrait */}
            <motion.div
              aria-hidden="true"
              style={{ x: bgX, y: bgY }}
              className="pointer-events-none absolute top-[14%] left-1/2 h-[340px] w-[340px] -translate-x-1/2 rounded-full blur-[95px] sm:h-[420px] sm:w-[420px]"
            >
              <div
                className="h-full w-full rounded-full"
                style={{
                  background:
                    "radial-gradient(circle, rgba(184,255,59,0.28) 0%, rgba(120,190,30,0.08) 52%, rgba(5,5,6,0) 74%)",
                }}
              />
            </motion.div>

            {/* Delicate architectural halo ring behind subject */}
            <motion.div
              aria-hidden="true"
              style={{ x: bgX, y: bgY }}
              className="pointer-events-none absolute top-[16%] left-1/2 h-[300px] w-[300px] -translate-x-1/2 rounded-full border border-[#B8FF3B]/18 sm:h-[390px] sm:w-[390px] lg:h-[430px] lg:w-[430px]"
            />

            {/* Cutout portrait with subtle cursor parallax & neon-lime rim glow */}
            <motion.div
              style={{ x: px, y: py }}
              className="relative z-10 flex w-full items-end justify-center"
            >
              <img
                src="/turanya-portrait-cutout.png"
                alt="Portrait of Turanya"
                fetchPriority="high"
                className="h-auto max-h-[54vh] w-auto select-none object-contain object-bottom sm:max-h-[62vh] lg:max-h-[82vh]"
                style={{
                  filter:
                    "drop-shadow(-14px -2px 26px rgba(184,255,59,0.16)) drop-shadow(16px 8px 34px rgba(0,0,0,0.92)) contrast(1.03) saturate(0.98)",
                }}
                draggable={false}
              />

              {/* Seamless fade into void-black floor */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#050506] via-[#050506]/65 to-transparent"
              />
            </motion.div>

            {/* Minimal floating identity caption */}
            <div className="pointer-events-none absolute right-2 bottom-8 z-20 hidden rounded-2xl border border-white/10 bg-[#0b0d10]/78 px-4 py-2.5 font-mono text-[10px] tracking-[0.16em] text-[#b4bbb0] backdrop-blur-xl sm:block">
              <div className="text-[#B8FF3B]">TURANYA // GSA 2026</div>
              <div className="mt-0.5 text-[#8f968a]">CSE &amp; AI &middot; NST</div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Scroll cue */}
      <a
        href="#ide"
        aria-label="Scroll to Developer Workspace"
        className="absolute bottom-6 left-1/2 z-20 hidden -translate-x-1/2 flex-col items-center gap-2 font-mono text-[10px] tracking-[0.26em] text-[#7f867b] uppercase transition hover:text-[#B8FF3B] md:flex"
      >
        <span>Scroll</span>
        <span className="h-8 w-[1px] bg-gradient-to-b from-[#B8FF3B] to-transparent" />
      </a>
    </section>
  );
}
