"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  GraduationCap,
  Compass,
  Route,
  Target,
  User,
  Sparkles,
  Code2,
  X,
  ChevronLeft,
  ChevronRight,
  Expand,
} from "lucide-react";
import { ABOUT } from "@/data/portfolio";

interface LightboxState {
  title: string;
  slides: { src: string; caption: string }[];
  index: number;
}

export function AboutSection() {
  const [lightbox, setLightbox] = useState<LightboxState | null>(null);

  const openLightbox = (
    title: string,
    slides: { src: string; caption: string }[],
    index = 0
  ) => {
    setLightbox({ title, slides, index });
  };

  const goPrev = () => {
    setLightbox((prev) =>
      prev
        ? {
            ...prev,
            index: (prev.index - 1 + prev.slides.length) % prev.slides.length,
          }
        : null
    );
  };

  const goNext = () => {
    setLightbox((prev) =>
      prev
        ? { ...prev, index: (prev.index + 1) % prev.slides.length }
        : null
    );
  };

  return (
    <section
      id="about"
      className="relative overflow-hidden border-t border-white/6 bg-void py-24 sm:py-32"
    >
      <div
        className="pointer-events-none absolute top-1/3 left-[-12%] h-[420px] w-[420px] rounded-full blur-[120px]"
        style={{ background: "rgba(184, 255, 59, 0.08)" }}
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.65 }}
          className="mb-14 flex flex-col justify-between gap-6 lg:flex-row lg:items-end"
        >
          <div>
            <p className="mb-3 inline-flex items-center gap-2 font-mono text-[11px] tracking-[0.22em] text-[#B8FF3B] uppercase">
              <User className="h-3.5 w-3.5" />
              02 // About Me
            </p>
            <h2 className="font-display text-3xl font-bold tracking-tight text-[#f5f7f2] sm:text-5xl">
              The mind behind the screen.
            </h2>
          </div>
          <span className="inline-flex w-fit items-center rounded-full border border-[#B8FF3B]/30 bg-[#B8FF3B]/8 px-3.5 py-1.5 font-mono text-[10px] tracking-[0.16em] text-[#B8FF3B] uppercase">
            B.Tech CSE &amp; AI &middot; Newton School of Technology, Rishihood University
          </span>
        </motion.div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Introduction */}
          <motion.article
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6 }}
            className="glass-panel glass-panel-hover rounded-3xl p-7 sm:p-9 lg:col-span-7"
          >
            <p className="font-mono text-[11px] tracking-[0.18em] text-[#B8FF3B] uppercase">
              Introduction
            </p>
            <div className="mt-4 space-y-4 text-base leading-relaxed text-[#e8ede4] sm:text-lg">
              {ABOUT.introduction.split("\n\n").map((para, idx) => (
                <p key={idx}>{para}</p>
              ))}
            </div>

            <div className="mt-8 border-t border-white/8 pt-6">
              <div className="mb-3.5 flex items-center gap-2 font-mono text-[11px] tracking-[0.18em] text-[#9aa195] uppercase">
                <Compass className="h-3.5 w-3.5 text-[#B8FF3B]" />
                Interests
              </div>
              <div className="flex flex-wrap gap-2">
                {ABOUT.interests.map((item) => (
                  <span
                    key={item}
                    className="rounded-full border border-white/10 bg-white/[0.03] px-3.5 py-1.5 text-xs text-[#d6dcd1] transition hover:border-[#B8FF3B]/55 hover:bg-[#B8FF3B]/10 hover:text-[#B8FF3B]"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          </motion.article>

          {/* Personal goals */}
          <motion.article
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6, delay: 0.08 }}
            className="glass-panel glass-panel-hover relative flex flex-col justify-between overflow-hidden rounded-3xl p-7 sm:p-9 lg:col-span-5"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-20 -right-20 h-44 w-44 rounded-full blur-[70px]"
              style={{ background: "rgba(184, 255, 59, 0.14)" }}
            />
            <div className="relative z-10">
              <div className="flex items-center gap-2 font-mono text-[11px] tracking-[0.18em] text-[#B8FF3B] uppercase">
                <Target className="h-3.5 w-3.5" />
                Personal Goals
              </div>
              <h3 className="mt-4 font-display text-2xl leading-tight font-bold tracking-tight text-[#f5f7f2] sm:text-[1.65rem]">
                Building technology at global scale<span className="text-[#B8FF3B]">.</span>
              </h3>
              <p className="mt-4 text-sm leading-relaxed text-[#cfd6c9] sm:text-[15px]">
                {ABOUT.personalGoals}
              </p>
            </div>
            <div className="relative z-10 mt-7 flex flex-wrap gap-2 border-t border-white/8 pt-5">
              {["Apple · Microsoft · Google", "Open Source", "GSoC", "ICPC"].map(
                (milestone) => (
                  <span
                    key={milestone}
                    className="rounded-full border border-[#B8FF3B]/28 bg-[#B8FF3B]/8 px-3 py-1 font-mono text-[10px] tracking-wider text-[#B8FF3B]"
                  >
                    {milestone}
                  </span>
                )
              )}
            </div>
          </motion.article>

          {/* Leadership & Community Highlight — Google Student Ambassador 2026 */}
          <motion.article
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="glass-panel glass-panel-hover rounded-3xl p-7 sm:p-9 lg:col-span-6"
          >
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-2 font-mono text-[11px] tracking-[0.18em] text-[#B8FF3B] uppercase">
                <Sparkles className="h-4 w-4" />
                Leadership &amp; Community
              </div>
              <span className="rounded-full border border-[#B8FF3B]/35 bg-[#B8FF3B]/10 px-3 py-1 font-mono text-[10px] text-[#B8FF3B]">
                2026
              </span>
            </div>

            <h3 className="mt-4 font-display text-2xl font-bold text-[#f5f7f2]">
              {ABOUT.leadership.title}
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-[#c6cdc0]">
              {ABOUT.leadership.points.map((point, idx) => (
                <li key={idx} className="flex items-start gap-2.5">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#B8FF3B]" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>

            <div className="mt-6 grid grid-cols-3 gap-2.5">
              {ABOUT.leadership.gallery.map((photo, idx) => (
                <button
                  key={photo.src}
                  type="button"
                  onClick={() =>
                    openLightbox(
                      ABOUT.leadership.title,
                      ABOUT.leadership.gallery,
                      idx
                    )
                  }
                  className="group relative aspect-[4/3] overflow-hidden rounded-2xl border border-white/10 bg-[#0b0d10]"
                >
                  <img
                    src={photo.src}
                    alt={photo.caption}
                    className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 flex items-end justify-end bg-gradient-to-t from-black/60 via-transparent to-transparent p-2 opacity-0 transition-opacity group-hover:opacity-100">
                    <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-[#B8FF3B] text-[#050506]">
                      <Expand className="h-3 w-3" />
                    </span>
                  </div>
                </button>
              ))}
            </div>
          </motion.article>

          {/* Hackathon Experience Highlight — FORK IT 2026 */}
          <motion.article
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6, delay: 0.14 }}
            className="glass-panel glass-panel-hover rounded-3xl p-7 sm:p-9 lg:col-span-6"
          >
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-2 font-mono text-[11px] tracking-[0.18em] text-[#B8FF3B] uppercase">
                <Code2 className="h-4 w-4" />
                Hackathon Experience
              </div>
              <span className="rounded-full border border-white/15 bg-white/[0.04] px-3 py-1 font-mono text-[10px] text-[#d5dbd0]">
                {ABOUT.hackathon.format}
              </span>
            </div>

            <h3 className="mt-4 font-display text-2xl font-bold text-[#f5f7f2]">
              {ABOUT.hackathon.title}
            </h3>
            <p className="mt-1 font-mono text-[11px] text-[#B8FF3B]">
              {ABOUT.hackathon.event}
            </p>
            <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-[#c6cdc0]">
              {ABOUT.hackathon.points.map((point, idx) => (
                <li key={idx} className="flex items-start gap-2.5">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#B8FF3B]" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>

            <div className="mt-6 grid grid-cols-3 gap-2.5">
              {ABOUT.hackathon.gallery.map((photo, idx) => (
                <button
                  key={photo.src}
                  type="button"
                  onClick={() =>
                    openLightbox(
                      ABOUT.hackathon.title,
                      ABOUT.hackathon.gallery,
                      idx
                    )
                  }
                  className="group relative aspect-[4/3] overflow-hidden rounded-2xl border border-white/10 bg-[#0b0d10]"
                >
                  <img
                    src={photo.src}
                    alt={photo.caption}
                    className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 flex items-end justify-end bg-gradient-to-t from-black/60 via-transparent to-transparent p-2 opacity-0 transition-opacity group-hover:opacity-100">
                    <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-[#B8FF3B] text-[#050506]">
                      <Expand className="h-3 w-3" />
                    </span>
                  </div>
                </button>
              ))}
            </div>
          </motion.article>

          {/* Academic Background */}
          <motion.article
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6, delay: 0.16 }}
            className="glass-panel glass-panel-hover rounded-3xl p-7 sm:p-9 lg:col-span-5"
          >
            <div className="mb-6 flex items-center gap-2 font-mono text-[11px] tracking-[0.18em] text-[#B8FF3B] uppercase">
              <GraduationCap className="h-4 w-4" />
              Academic Background
            </div>
            <div className="space-y-6">
              {ABOUT.academicBackground.map((edu, idx) => (
                <div key={idx} className="border-l border-[#B8FF3B]/45 pl-4">
                  <p className="font-mono text-[11px] text-[#B8FF3B]">
                    {edu.period}
                  </p>
                  <h3 className="mt-1 text-base font-semibold text-[#f5f7f2]">
                    {edu.title}
                  </h3>
                  <p className="text-sm text-[#cfd6c9]">{edu.institution}</p>
                  <p className="mt-2 text-xs leading-relaxed text-[#9ea698]">
                    {edu.details}
                  </p>
                </div>
              ))}
            </div>
          </motion.article>

          {/* Technical Journey */}
          <motion.article
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="glass-panel glass-panel-hover rounded-3xl p-7 sm:p-9 lg:col-span-7"
          >
            <div className="mb-6 flex items-center gap-2 font-mono text-[11px] tracking-[0.18em] text-[#B8FF3B] uppercase">
              <Route className="h-4 w-4" />
              Technical Journey
            </div>
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">
              {ABOUT.technicalJourney.map((step) => (
                <div
                  key={step.phase}
                  className="rounded-2xl border border-white/8 bg-white/[0.02] p-5"
                >
                  <span className="font-mono text-xs text-[#B8FF3B]">
                    {step.phase}
                  </span>
                  <h3 className="mt-2 text-base font-semibold text-[#f5f7f2]">
                    {step.label}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-[#9aa195]">
                    {step.text}
                  </p>
                </div>
              ))}
            </div>
          </motion.article>
        </div>
      </div>

      {/* Expandable Image Lightbox */}
      <AnimatePresence>
        {lightbox && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightbox(null)}
            className="fixed inset-0 z-[110] flex items-center justify-center bg-black/88 p-4 backdrop-blur-xl"
            role="dialog"
            aria-modal="true"
            aria-label={lightbox.title}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.26 }}
              onClick={(e) => e.stopPropagation()}
              className="glass-panel relative w-full max-w-3xl overflow-hidden rounded-3xl shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setLightbox(null)}
                aria-label="Close gallery"
                className="absolute top-4 right-4 z-10 inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-black/75 text-[#f5f7f2] transition hover:border-[#B8FF3B] hover:text-[#B8FF3B]"
              >
                <X className="h-4 w-4" />
              </button>
              <div className="relative aspect-[16/10] w-full bg-[#090b0d]">
                <img
                  src={lightbox.slides[lightbox.index]?.src}
                  alt={lightbox.slides[lightbox.index]?.caption}
                  className="h-full w-full object-contain"
                />
                {lightbox.slides.length > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={goPrev}
                      aria-label="Previous image"
                      className="absolute top-1/2 left-3 -translate-y-1/2 inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-black/75 text-[#f5f7f2] transition hover:border-[#B8FF3B] hover:text-[#B8FF3B]"
                    >
                      <ChevronLeft className="h-5 w-5" />
                    </button>
                    <button
                      type="button"
                      onClick={goNext}
                      aria-label="Next image"
                      className="absolute top-1/2 right-3 -translate-y-1/2 inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-black/75 text-[#f5f7f2] transition hover:border-[#B8FF3B] hover:text-[#B8FF3B]"
                    >
                      <ChevronRight className="h-5 w-5" />
                    </button>
                  </>
                )}
              </div>
              <div className="p-6">
                <p className="font-mono text-[11px] text-[#B8FF3B]">
                  {lightbox.title} &middot; {lightbox.index + 1} /{" "}
                  {lightbox.slides.length}
                </p>
                <p className="mt-1.5 text-sm text-[#d6dcd1]">
                  {lightbox.slides[lightbox.index]?.caption}
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
