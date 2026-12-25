"use client";

import { useState, type MouseEvent } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, Code2, Layers } from "lucide-react";
import { PROJECTS, type ProjectItem } from "@/data/portfolio";

function ProjectCard3D({ project }: { project: ProjectItem }) {
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });

  const onMove = (e: MouseEvent<HTMLElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width;
    const py = (e.clientY - r.top) / r.height;
    setTilt({ rx: (0.5 - py) * 7, ry: (px - 0.5) * 7 });
  };

return (
  <motion.article
    initial={{ opacity: 0, y: 28 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.65 }}
      onMouseMove={onMove}
      onMouseLeave={() => setTilt({ rx: 0, ry: 0 })}
      style={{
        transform: `perspective(1200px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
        transition: "transform 0.24s ease-out",
      }}
      className="glass-panel glass-panel-hover group flex flex-col overflow-hidden rounded-3xl"
    >
      {/* Visual preview */}
      <div className="relative aspect-[16/10] overflow-hidden border-b border-white/8 bg-[#0a0c0f]">
        <img
          src={project.image}
          alt={project.title}
          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
          loading="lazy"
        />
        <div className="absolute top-4 left-4 right-4 flex items-center justify-between">
          <span className="rounded-full border border-[#B8FF3B]/40 bg-[#050506]/80 px-3 py-1 font-mono text-[11px] font-semibold text-[#B8FF3B] backdrop-blur-md">
            {project.index}
          </span>
          <span className="rounded-full border border-white/15 bg-[#050506]/80 px-3 py-1 font-mono text-[10px] tracking-wider text-[#cfd5ca] uppercase backdrop-blur-md">
            {project.status}
          </span>
        </div>
      </div>

      {/* Info */}
      <div className="flex flex-1 flex-col p-6 sm:p-7">
        <p className="font-mono text-[11px] tracking-[0.16em] text-[#B8FF3B] uppercase">
          {project.tagline}
        </p>
        <h3 className="mt-2 font-display text-2xl font-bold text-[#f5f7f2]">
          {project.title}
        </h3>
        <p className="mt-3 flex-1 text-sm leading-relaxed text-[#9ea599]">
          {project.description}
        </p>

        {/* Stack */}
        <div className="mt-5 flex flex-wrap gap-2">
          {project.stack.map((tech) => (
            <span
              key={tech}
              className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 font-mono text-[11px] text-[#cfd5ca]"
            >
              {tech}
            </span>
          ))}
        </div>

        {/* Links — hidden only for Trail-Plate */}
        {project.id !== "proj-trail-plate" && (
          <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-white/8 pt-5">
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full bg-[#B8FF3B] px-4 py-2 text-xs font-bold text-[#050506] transition hover:bg-[#d7ff82]"
            >
              Live Preview
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
            <a
              href={project.sourceUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full border border-white/15 px-4 py-2 text-xs font-medium text-[#e4e9df] transition hover:border-[#B8FF3B]/55 hover:text-[#B8FF3B]"
            >
              <Code2 className="h-3.5 w-3.5" />
              Source Code
            </a>
          </div>
                )}
      </div>
    </motion.article>
  );
}

export function ProjectShowcase() {
  return (
    <section
      id="projects"
      className="relative overflow-hidden border-t border-white/6 bg-void py-24 sm:py-32"
    >
      <div className="bg-luxury-grid pointer-events-none absolute inset-0 opacity-40" />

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
              <Layers className="h-3.5 w-3.5" />
              04 // Project Showcase
            </p>
            <h2 className="font-display text-3xl font-bold tracking-tight text-[#f5f7f2] sm:text-5xl">
              Selected builds &amp; experiments.
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#9aa195] sm:text-base">
            Interactive 3D-tilting project cards featuring clearly labelled
            placeholder builds until live projects are published.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 gap-7 md:grid-cols-2">
          {PROJECTS.map((project) => (
            <ProjectCard3D key={project.id} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
}
