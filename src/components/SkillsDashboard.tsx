"use client";

import { motion } from "framer-motion";
import { Code, Globe, Sparkles, Cpu, Compass, Grid3x3 } from "lucide-react";
import { SKILL_CATEGORIES, type SkillCategory } from "@/data/portfolio";

function CategoryIcon({ icon }: { icon: SkillCategory["icon"] }) {
  const cls = "h-5 w-5 text-[#B8FF3B]";
  switch (icon) {
    case "code":
      return <Code className={cls} />;
    case "globe":
      return <Globe className={cls} />;
    case "sparkles":
      return <Sparkles className={cls} />;
    case "cpu":
      return <Cpu className={cls} />;
    default:
      return <Compass className={cls} />;
  }
}

export function SkillsDashboard() {
  return (
    <section
      id="skills"
      className="relative overflow-hidden border-t border-white/6 bg-[#07080a] py-24 sm:py-32"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/4 right-[-10%] h-[360px] w-[360px] rounded-full blur-[120px]"
        style={{ background: "rgba(184, 255, 59, 0.06)" }}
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
              <Grid3x3 className="h-3.5 w-3.5" />
              05 // Skills Dashboard
            </p>
            <h2 className="font-display text-3xl font-bold tracking-tight text-[#f5f7f2] sm:text-5xl">
              Toolkit &amp; explorations.
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#9aa195] sm:text-base">
            A snapshot of the programming language, frontend stack, creative
            tools, and emerging domains I am actively exploring.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {SKILL_CATEGORIES.map((category, idx) => {
            const isWide = idx === 4;
            return (
              <motion.article
                key={category.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.55, delay: idx * 0.05 }}
                className={`glass-panel glass-panel-hover flex flex-col rounded-3xl p-7 ${
                  isWide ? "md:col-span-2 lg:col-span-2" : ""
                }`}
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex h-11 w-11 items-center justify-center rounded-2xl border border-[#B8FF3B]/30 bg-[#B8FF3B]/10">
                    <CategoryIcon icon={category.icon} />
                  </div>
                  <span className="font-mono text-[10px] tracking-[0.18em] text-[#7c8476] uppercase">
                    0{idx + 1}
                  </span>
                </div>

                <h3 className="mt-5 font-display text-xl font-bold text-[#f5f7f2]">
                  {category.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#9ca397]">
                  {category.subtitle}
                </p>

                <div className="mt-6 flex flex-wrap gap-2 pt-1">
                  {category.items.map((skill) => {
                    const isStrongest = skill.note === "Strongest";
                    return (
                      <motion.span
                        key={skill.name}
                        whileHover={{ y: -2 }}
                        transition={{ duration: 0.18 }}
                        className={`inline-flex cursor-default items-center gap-2 rounded-xl border px-3.5 py-2 text-xs font-medium transition ${
                          isStrongest
                            ? "border-[#B8FF3B]/55 bg-[#B8FF3B]/12 text-[#f5f7f2] hover:border-[#B8FF3B] hover:bg-[#B8FF3B]/18"
                            : "border-white/10 bg-white/[0.03] text-[#e4e9df] hover:border-[#B8FF3B]/45 hover:bg-[#B8FF3B]/8 hover:text-[#f5f7f2]"
                        }`}
                      >
                        {isStrongest && (
                          <span
                            aria-hidden="true"
                            className="h-1.5 w-1.5 rounded-full bg-[#B8FF3B]"
                          />
                        )}
                        <span>{skill.name}</span>
                        {skill.note && (
                          <span className="rounded bg-[#B8FF3B]/18 px-1.5 py-0.5 font-mono text-[9px] font-semibold tracking-wider text-[#B8FF3B] uppercase">
                            {skill.note}
                          </span>
                        )}
                      </motion.span>
                    );
                  })}
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
