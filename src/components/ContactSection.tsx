"use client";

import { motion } from "framer-motion";
import { Radio, Github, Linkedin, ArrowUpRight, Mail } from "lucide-react";
import { PROFILE } from "@/data/portfolio";

export function ContactSection() {
  const socials = [
    {
      label: "GitHub",
      handle: "github.com/Turanya08",
      href: PROFILE.github,
      icon: Github,
    },
    {
      label: "LinkedIn",
      handle: "linkedin.com/in/turanya08",
      href: PROFILE.linkedin,
      icon: Linkedin,
    },
  ].filter((item) => Boolean(item.href));

  return (
    <section
      id="contact"
      className="relative overflow-hidden border-t border-white/8 bg-void pt-24 pb-12 sm:pt-32"
    >
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[520px]"
        style={{
          background:
            "radial-gradient(ellipse 65% 60% at 50% 65%, rgba(184,255,59,0.14) 0%, rgba(5,5,6,0) 70%)",
        }}
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="glass-panel grid grid-cols-1 items-center gap-10 overflow-hidden rounded-[2.25rem] p-8 sm:p-12 lg:grid-cols-12 lg:p-14">
          {/* Left invitation & verified social links */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.65 }}
            className="lg:col-span-7"
          >
            <p className="mb-4 inline-flex items-center gap-2 font-mono text-[11px] tracking-[0.22em] text-[#B8FF3B] uppercase">
              <Radio className="h-3.5 w-3.5 animate-pulse" />
              06 // Open Transmission
            </p>
            <h2 className="font-display text-4xl leading-[1.02] font-extrabold tracking-tight text-[#f5f7f2] sm:text-6xl">
              Let&apos;s create something extraordinary
              <span className="text-[#B8FF3B]">.</span>
            </h2>
            <p className="mt-5 max-w-lg text-sm leading-relaxed text-[#a1a89c] sm:text-base">
              Always open to meaningful collaborations, ambitious projects, and
              thoughtful conversations around software engineering, AI, and
              creative technology. Reach out on GitHub or LinkedIn below.
            </p>

            {/* Verified external profiles */}
            {socials.length > 0 && (
              <div className="mt-8 flex flex-wrap items-center gap-4">
                {socials.map((social) => {
                  const Icon = social.icon;
                  return (
                    <motion.a
                      key={social.label}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      whileHover={{ y: -2 }}
                      transition={{ duration: 0.18 }}
                      className="group inline-flex items-center gap-3.5 rounded-2xl border border-white/12 bg-white/[0.03] px-5 py-3.5 transition hover:border-[#B8FF3B]/65 hover:bg-[#B8FF3B]/10 hover:shadow-[0_0_32px_rgba(184,255,59,0.2)]"
                    >
                      <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#B8FF3B]/30 bg-[#B8FF3B]/10 text-[#B8FF3B] transition group-hover:bg-[#B8FF3B] group-hover:text-[#050506]">
                        <Icon className="h-5 w-5" />
                      </span>
                      <span className="text-left">
                        <span className="block text-sm font-semibold text-[#f5f7f2]">
                          {social.label}
                        </span>
                        <span className="block font-mono text-[11px] text-[#8f968a] transition group-hover:text-[#B8FF3B]">
                          {social.handle}
                        </span>
                      </span>
                      <ArrowUpRight className="ml-1 h-4 w-4 text-[#8f968a] transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#B8FF3B]" />
                    </motion.a>
                  );
                })}
                <motion.a
                  href="mailto:turanya.26370@nst.rishihood.edu.in"
                  whileHover={{ y: -2 }}
                  transition={{ duration: 0.18 }}
                  className="group inline-flex max-w-full items-center gap-3.5 rounded-2xl border border-white/12 bg-white/[0.03] px-5 py-3.5 transition hover:border-[#B8FF3B]/65 hover:bg-[#B8FF3B]/10 hover:shadow-[0_0_32px_rgba(184,255,59,0.2)]"
                >
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#B8FF3B]/30 bg-[#B8FF3B]/10 text-[#B8FF3B] transition group-hover:bg-[#B8FF3B] group-hover:text-[#050506]">
                    <Mail className="h-5 w-5" />
                  </span>
                  <span className="min-w-0 text-left">
                    <span className="block text-sm font-semibold text-[#f5f7f2]">
                      Email
                    </span>
                    <span className="block break-all font-mono text-[11px] text-[#8f968a] transition group-hover:text-[#B8FF3B]">
                      turanya.26370@nst.rishihood.edu.in
                    </span>
                  </span>
                  <ArrowUpRight className="ml-1 h-4 w-4 shrink-0 text-[#8f968a] transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#B8FF3B]" />
                </motion.a>
              </div>
            )}
          </motion.div>

          {/* Right LeetCode visual card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.65, delay: 0.08 }}
            className="flex items-center justify-center lg:col-span-5"
          >
            <div className="group relative w-full max-w-[460px] overflow-hidden rounded-3xl border border-[#B8FF3B]/30 bg-[#080a0d]/85 p-2 shadow-[0_24px_70px_-24px_rgba(0,0,0,0.9),0_0_36px_-14px_rgba(184,255,59,0.22)] backdrop-blur-xl transition-all duration-300 hover:border-[#B8FF3B]/60 hover:shadow-[0_28px_80px_-24px_rgba(0,0,0,0.95),0_0_48px_-12px_rgba(184,255,59,0.34)]">
              <div className="overflow-hidden rounded-2xl bg-[#050608]">
                <img
                  src="/gitt.jpg"
                  alt="Turanya's LeetCode profile and problem-solving activity."
                  className="h-auto w-full object-contain transition-transform duration-500 group-hover:scale-[1.03]"
                  loading="lazy"
                />
              </div>
            </div>
          </motion.div>
        </div>

        {/* Footer */}
        <footer className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-white/6 pt-8 font-mono text-[11px] text-[#7c8378] sm:flex-row">
          <div className="flex items-center gap-2.5">
            <span className="h-2 w-2 rounded-full bg-[#B8FF3B]" />
            <span className="tracking-[0.16em] text-[#d5dbd0] uppercase">
              {PROFILE.brand}
            </span>
            <span>&middot; {new Date().getFullYear()}</span>
          </div>
          <p>{PROFILE.tagline}</p>
          <a href="#hero" className="transition hover:text-[#B8FF3B]">
            Back to top ↑
          </a>
        </footer>
      </div>
    </section>
  );
}
