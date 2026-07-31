"use client";

import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { PROJECTS } from "@/lib/data";
import { cn } from "@/utils/cn";
import { motion } from "framer-motion";
import { ArrowUpRight, Github } from "lucide-react";

const GRADIENTS = [
  "from-indigo-500/15 via-violet-500/10 to-sky-500/15",
  "from-sky-500/15 via-indigo-500/10 to-violet-500/15",
  "from-violet-500/15 via-sky-500/10 to-indigo-500/15",
];

export function Projects() {
  return (
    <section id="projects" className="relative py-28 sm:py-36">
      <Container>
        <SectionHeading
          eyebrow="Featured Projects"
          title="A few things I've built"
          description="From AI-powered tools to full-stack products — each one shipped end-to-end."
        />

        <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-2">
          {PROJECTS.map((project, i) => (
            <motion.article
              key={project.id}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.55, delay: (i % 4) * 0.08 }}
              className={cn(
                "group relative flex flex-col overflow-hidden rounded-4xl border border-black/[0.06] bg-white/70 shadow-card backdrop-blur-xl transition-all duration-300 hover:-translate-y-1.5 hover:shadow-glow",
                project.size === "lg" && "md:col-span-2"
              )}
            >
              <div
                className={cn(
                  "relative flex h-48 items-center justify-center overflow-hidden bg-gradient-to-br",
                  GRADIENTS[i % GRADIENTS.length]
                )}
              >
                <div
                  aria-hidden="true"
                  className="absolute inset-0 opacity-40 [background-image:radial-gradient(circle_at_1px_1px,rgba(11,15,25,0.15)_1px,transparent_0)] [background-size:18px_18px]"
                />
                <span className="relative font-display text-2xl font-semibold tracking-tight text-ink/80 transition-transform duration-500 group-hover:scale-105">
                  {project.title}
                </span>
              </div>

              <div className="flex flex-1 flex-col p-7">
                <h3 className="font-display text-lg font-semibold text-ink">
                  {project.title}
                </h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-450">
                  {project.description}
                </p>

                <div className="mt-4 flex flex-wrap gap-2">
                  {project.tech.map((t) => (
                    <span
                      key={t}
                      className="rounded-full border border-black/[0.06] bg-indigo-50/70 px-3 py-1 font-mono text-[11px] font-medium text-indigo-600"
                    >
                      {t}
                    </span>
                  ))}
                </div>

                <div className="mt-6 flex items-center gap-3">
                  {project.github && (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-full border border-black/10 px-4 py-2 text-xs font-medium text-ink/70 transition-colors hover:border-indigo-300 hover:bg-indigo-50 hover:text-indigo-600"
                    >
                      <Github size={14} />
                      Code
                    </a>
                  )}
                  {project.demo && (
                    <a
                      href={project.demo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-full bg-grad-primary px-4 py-2 text-xs font-medium text-white shadow-soft transition-transform hover:scale-[1.03]"
                    >
                      Live Demo
                      <ArrowUpRight size={14} />
                    </a>
                  )}
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </Container>
    </section>
  );
}
