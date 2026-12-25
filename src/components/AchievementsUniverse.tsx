"use client";

import { useState, type MouseEvent } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Trophy,
  Eye,
  X,
  Calendar,
  Award,
  Images,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import {
  ACHIEVEMENTS,
  ACHIEVEMENT_CATEGORIES,
  type AchievementItem,
} from "@/data/portfolio";

function TiltAchievementCard({
  item,
  onPreview,
}: {
  item: AchievementItem;
  onPreview: (item: AchievementItem, startIndex?: number) => void;
}) {
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, gx: 50, gy: 50 });
  const hasGallery = Boolean(item.gallery && item.gallery.length > 1);

  const handleMove = (e: MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    setTilt({
      rx: (0.5 - py) * (hasGallery ? 4 : 9),
      ry: (px - 0.5) * (hasGallery ? 4 : 9),
      gx: px * 100,
      gy: py * 100,
    });
  };

  const handleLeave = () => setTilt({ rx: 0, ry: 0, gx: 50, gy: 50 });

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 22 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.96 }}
      transition={{ duration: 0.38 }}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      style={{
        transform: `perspective(1000px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
        transition: "transform 0.22s ease-out",
      }}
      className={`glass-panel glass-panel-hover group relative flex flex-col overflow-hidden rounded-3xl ${
        hasGallery ? "md:col-span-2 lg:col-span-2" : ""
      }`}
    >
      {/* Dynamic cursor light */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{
          background: `radial-gradient(360px circle at ${tilt.gx}% ${tilt.gy}%, rgba(184,255,59,0.12), transparent 65%)`,
        }}
      />

      {/* Image frame (single or cinematic main + supporting gallery) */}
      {hasGallery && item.gallery ? (
        <div className="grid grid-cols-1 gap-1.5 border-b border-white/8 bg-[#0b0d10] p-1.5 sm:grid-cols-12">
          <button
            type="button"
            onClick={() => onPreview(item, 0)}
            className="relative aspect-[16/10] overflow-hidden rounded-2xl text-left sm:col-span-8 sm:aspect-auto sm:min-h-[290px]"
          >
            <img
              src={item.gallery[0].src}
              alt={item.gallery[0].caption}
              className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
              loading="lazy"
            />
            <div className="absolute top-3 left-3 flex flex-wrap items-center gap-2">
              <span className="rounded-full border border-[#B8FF3B]/45 bg-[#050506]/82 px-3 py-1 font-mono text-[10px] tracking-wider text-[#B8FF3B] uppercase backdrop-blur-md">
                {item.category}
              </span>
              <span className="inline-flex items-center gap-1 rounded-full border border-white/15 bg-[#050506]/82 px-2.5 py-1 font-mono text-[10px] text-[#e4e9df] backdrop-blur-md">
                <Images className="h-3 w-3 text-[#B8FF3B]" />
                {item.gallery.length} Photos
              </span>
            </div>
          </button>
          <div
            className={`grid gap-1.5 sm:col-span-4 ${
              item.gallery.length >= 4
                ? "grid-cols-3 sm:grid-cols-1"
                : "grid-cols-2 sm:grid-cols-1"
            }`}
          >
            {item.gallery.slice(1).map((photo, idx) => (
              <button
                key={photo.src}
                type="button"
                onClick={() => onPreview(item, idx + 1)}
                className={`relative aspect-[16/10] overflow-hidden rounded-2xl sm:aspect-auto ${
                  item.gallery && item.gallery.length >= 4
                    ? "sm:min-h-[92px]"
                    : "sm:min-h-[142px]"
                }`}
              >
                <img
                  src={photo.src}
                  alt={photo.caption}
                  className="h-full w-full object-cover object-top transition-transform duration-500 hover:scale-105"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
              </button>
            ))}
          </div>
        </div>
      ) : (
        <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-white/8 bg-[#0b0d10]">
          <img
            src={item.image}
            alt={item.title}
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
            loading="lazy"
          />
          <div className="absolute top-3 left-3 flex flex-wrap items-center gap-2">
            <span className="rounded-full border border-[#B8FF3B]/45 bg-[#050506]/80 px-3 py-1 font-mono text-[10px] tracking-wider text-[#B8FF3B] uppercase backdrop-blur-md">
              {item.category}
            </span>
            {item.placeholder && (
              <span className="rounded-full border border-white/15 bg-[#050506]/80 px-2.5 py-1 font-mono text-[10px] text-[#aeb5a9] backdrop-blur-md">
                Placeholder
              </span>
            )}
          </div>
        </div>
      )}

      {/* Content */}
      <div className="relative z-10 flex flex-1 flex-col p-6">
        <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] text-[#8d9488]">
          <span className="inline-flex items-center gap-1.5">
            <Calendar className="h-3.5 w-3.5 text-[#B8FF3B]" />
            {item.date}
          </span>
          {item.issuer && (
            <span className="truncate text-right">{item.issuer}</span>
          )}
        </div>

        <h3 className="mt-3 font-display text-xl font-bold text-[#f5f7f2]">
          {item.title}
        </h3>

        {item.meta && (
          <p className="mt-1.5 font-mono text-[11px] tracking-wide text-[#B8FF3B]">
            {item.meta}
          </p>
        )}

        {item.medals && item.medals.length > 0 ? (
          <ul className="mt-3 flex-1 space-y-2">
            {item.medals.map((medal) => (
              <li
                key={medal.label}
                className="flex items-start gap-2.5 rounded-xl border border-white/8 bg-white/[0.025] px-3 py-2 text-xs leading-snug"
              >
                <span
                  aria-hidden="true"
                  className={`mt-1 h-2 w-2 shrink-0 rounded-full ${
                    medal.tier === "gold"
                      ? "bg-[#facc15] shadow-[0_0_8px_rgba(250,204,21,0.55)]"
                      : "bg-[#cd7f32] shadow-[0_0_8px_rgba(205,127,50,0.55)]"
                  }`}
                />
                <div>
                  <span
                    className={`font-semibold ${
                      medal.tier === "gold"
                        ? "text-[#fde047]"
                        : "text-[#e5a86b]"
                    }`}
                  >
                    {medal.award}
                  </span>
                  <span className="text-[#8d9488]"> — </span>
                  <span className="text-[#d6dcd1]">{medal.label}</span>
                </div>
              </li>
            ))}
          </ul>
        ) : (
          <p className="mt-2.5 flex-1 text-sm leading-relaxed text-[#9ea599]">
            {item.description}
          </p>
        )}

        <div className="mt-5 flex items-center justify-between border-t border-white/8 pt-4">
          <button
            type="button"
            onClick={() => onPreview(item, 0)}
            className="inline-flex items-center gap-2 rounded-full border border-[#B8FF3B]/35 bg-[#B8FF3B]/8 px-4 py-1.5 text-xs font-semibold text-[#B8FF3B] transition hover:bg-[#B8FF3B] hover:text-[#050506]"
          >
            <Eye className="h-3.5 w-3.5" />
            {hasGallery
              ? "Open Gallery"
              : item.certificateUrl
                ? "Preview Certificate"
                : "Inspect Card"}
          </button>
          <Award className="h-4 w-4 text-[#5e6659]" />
        </div>
      </div>
    </motion.div>
  );
}

export function AchievementsUniverse() {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [previewItem, setPreviewItem] = useState<AchievementItem | null>(null);
  const [previewIndex, setPreviewIndex] = useState(0);

  const openPreview = (item: AchievementItem, startIndex = 0) => {
    setPreviewItem(item);
    setPreviewIndex(startIndex);
  };

  const previewSlides = previewItem
    ? previewItem.gallery && previewItem.gallery.length > 0
      ? previewItem.gallery
      : [
          {
            src: previewItem.certificateUrl || previewItem.image,
            caption: previewItem.title,
          },
        ]
    : [];

  const goPrev = () =>
    setPreviewIndex((i) => (i - 1 + previewSlides.length) % previewSlides.length);
  const goNext = () =>
    setPreviewIndex((i) => (i + 1) % previewSlides.length);

  const filtered =
    selectedCategory === "All"
      ? ACHIEVEMENTS
      : ACHIEVEMENTS.filter((a) => a.category === selectedCategory);

  return (
    <section
      id="achievements"
      className="relative overflow-hidden border-t border-white/6 bg-[#07080a] py-24 sm:py-32"
    >
      <div
        className="pointer-events-none absolute right-[-10%] bottom-1/4 h-[460px] w-[460px] rounded-full blur-[130px]"
        style={{ background: "rgba(184, 255, 59, 0.09)" }}
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.65 }}
          className="mb-10 flex flex-col justify-between gap-6 lg:flex-row lg:items-end"
        >
          <div>
            <p className="mb-3 inline-flex items-center gap-2 font-mono text-[11px] tracking-[0.22em] text-[#B8FF3B] uppercase">
              <Trophy className="h-3.5 w-3.5" />
              03 // Achievements Universe
            </p>
            <h2 className="font-display text-3xl font-bold tracking-tight text-[#f5f7f2] sm:text-5xl">
              Proof of work &amp; milestones.
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#9aa195] sm:text-base">
            A curated gallery of real awards, certificates, hackathons,
            research, leadership roles, and campus moments.
          </p>
        </motion.div>

        {/* Category Filter Pills */}
        <div className="mb-10 flex flex-wrap gap-2">
          {ACHIEVEMENT_CATEGORIES.map((cat) => {
            const active = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`rounded-full border px-4 py-1.5 text-xs font-medium transition ${
                  active
                    ? "border-[#B8FF3B] bg-[#B8FF3B] text-[#050506]"
                    : "border-white/10 bg-white/[0.02] text-[#aeb5a9] hover:border-[#B8FF3B]/45 hover:text-[#f5f7f2]"
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* Cards grid */}
        {filtered.length === 0 ? (
          <div className="glass-panel rounded-3xl p-12 text-center">
            <p className="font-mono text-sm text-[#9aa195]">
              No items in &ldquo;{selectedCategory}&rdquo; yet.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            <AnimatePresence mode="popLayout">
              {filtered.map((item) => (
                <TiltAchievementCard
                  key={item.id}
                  item={item}
                  onPreview={openPreview}
                />
              ))}
            </AnimatePresence>
          </div>
        )}
      </div>

      {/* Preview Lightbox Modal */}
      <AnimatePresence>
        {previewItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setPreviewItem(null)}
            className="fixed inset-0 z-[110] flex items-center justify-center bg-black/85 p-4 backdrop-blur-xl"
            role="dialog"
            aria-modal="true"
            aria-label={previewItem.title}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 18 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 10 }}
              transition={{ duration: 0.28 }}
              onClick={(e) => e.stopPropagation()}
              className="glass-panel relative w-full max-w-3xl overflow-hidden rounded-3xl shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setPreviewItem(null)}
                aria-label="Close preview"
                className="absolute top-4 right-4 z-10 inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-black/70 text-[#f5f7f2] transition hover:border-[#B8FF3B] hover:text-[#B8FF3B]"
              >
                <X className="h-4 w-4" />
              </button>
              <div className="relative aspect-[16/10] w-full bg-[#090b0d]">
                <img
                  src={previewSlides[previewIndex]?.src}
                  alt={previewSlides[previewIndex]?.caption || previewItem.title}
                  className="h-full w-full object-contain"
                />
                {previewSlides.length > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={goPrev}
                      aria-label="Previous photo"
                      className="absolute top-1/2 left-3 -translate-y-1/2 inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-black/70 text-[#f5f7f2] transition hover:border-[#B8FF3B] hover:text-[#B8FF3B]"
                    >
                      <ChevronLeft className="h-5 w-5" />
                    </button>
                    <button
                      type="button"
                      onClick={goNext}
                      aria-label="Next photo"
                      className="absolute top-1/2 right-3 -translate-y-1/2 inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-black/70 text-[#f5f7f2] transition hover:border-[#B8FF3B] hover:text-[#B8FF3B]"
                    >
                      <ChevronRight className="h-5 w-5" />
                    </button>
                  </>
                )}
              </div>
              <div className="p-6 sm:p-8">
                <div className="flex flex-wrap items-center gap-3 font-mono text-[11px] text-[#B8FF3B]">
                  <span className="uppercase">{previewItem.category}</span>
                  <span className="text-[#5e655a]">&bull;</span>
                  <span className="text-[#aeb5a9]">{previewItem.date}</span>
                  {previewSlides.length > 1 && (
                    <>
                      <span className="text-[#5e655a]">&bull;</span>
                      <span className="text-[#e4e9df]">
                        Photo {previewIndex + 1} / {previewSlides.length}
                      </span>
                    </>
                  )}
                </div>
                <h3 className="mt-2 font-display text-2xl font-bold text-[#f5f7f2]">
                  {previewItem.title}
                </h3>
                {previewSlides.length > 1 && (
                  <p className="mt-1 font-mono text-xs text-[#B8FF3B]/90">
                    {previewSlides[previewIndex]?.caption}
                  </p>
                )}
                {previewItem.medals && previewItem.medals.length > 0 ? (
                  <ul className="mt-3 space-y-2">
                    {previewItem.medals.map((medal) => (
                      <li
                        key={medal.label}
                        className="flex items-center gap-2.5 rounded-xl border border-white/8 bg-white/[0.03] px-3.5 py-2.5 text-sm"
                      >
                        <span
                          aria-hidden="true"
                          className={`h-2.5 w-2.5 shrink-0 rounded-full ${
                            medal.tier === "gold"
                              ? "bg-[#facc15] shadow-[0_0_10px_rgba(250,204,21,0.55)]"
                              : "bg-[#cd7f32] shadow-[0_0_10px_rgba(205,127,50,0.55)]"
                          }`}
                        />
                        <span>
                          <strong
                            className={
                              medal.tier === "gold"
                                ? "text-[#fde047]"
                                : "text-[#e5a86b]"
                            }
                          >
                            {medal.award}
                          </strong>
                          <span className="text-[#8d9488]"> — </span>
                          <span className="text-[#e4e9df]">{medal.label}</span>
                        </span>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="mt-2 text-sm leading-relaxed text-[#a8afa3]">
                    {previewItem.description}
                  </p>
                )}
                {previewSlides.length > 1 && (
                  <div className="mt-5 flex gap-2 overflow-x-auto pb-1">
                    {previewSlides.map((slide, idx) => (
                      <button
                        key={slide.src}
                        type="button"
                        onClick={() => setPreviewIndex(idx)}
                        className={`relative h-14 w-24 shrink-0 overflow-hidden rounded-xl border transition ${
                          idx === previewIndex
                            ? "border-[#B8FF3B] ring-1 ring-[#B8FF3B]"
                            : "border-white/10 opacity-65 hover:opacity-100"
                        }`}
                      >
                        <img
                          src={slide.src}
                          alt={slide.caption}
                          className="h-full w-full object-cover object-top"
                        />
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
