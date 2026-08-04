"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { motion } from "framer-motion";
import type { Project } from "@/data/projects";

export function ProjectCard({ project, index }: { project: Project; index: number }) {
  return (
    <motion.article
      className="project-card"
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.7, delay: index * 0.06 }}
    >
      <Link href={`/projects/${project.slug}`} className="group block">
        <div
          className="project-visual noise aspect-[16/10] rounded-[1.75rem] p-5 sm:p-8"
          style={{ background: project.visual.background }}
        >
          <div className="flex h-full flex-col justify-between rounded-[1.25rem] border border-white/25 bg-black/10 p-5 text-white backdrop-blur-[2px] transition duration-500 group-hover:scale-[0.985] sm:p-8">
            <div className="flex items-start justify-between">
              <span className="text-sm uppercase tracking-[0.15em] opacity-80">
                {String(index + 1).padStart(2, "0")}
              </span>
              <ArrowUpRight className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
            </div>
            <div>
              <p className="mb-3 text-sm uppercase tracking-[0.14em] opacity-75">{project.category}</p>
              <h3 className="max-w-3xl font-serif text-3xl leading-tight sm:text-5xl">{project.title}</h3>
            </div>
          </div>
        </div>

        <div className="flex flex-col justify-between gap-4 py-6 sm:flex-row">
          <p className="max-w-2xl text-base leading-7" style={{ color: "var(--muted)" }}>
            {project.summary}
          </p>
          <div className="flex shrink-0 flex-wrap gap-2">
            {project.tools.slice(0, 3).map((tool) => (
              <span key={tool} className="rounded-full border px-3 py-1 text-xs" style={{ borderColor: "var(--border)" }}>
                {tool}
              </span>
            ))}
          </div>
        </div>
      </Link>
    </motion.article>
  );
}
