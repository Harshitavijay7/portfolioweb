"use client";

import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { EDUCATION } from "@/lib/data";
import { motion } from "framer-motion";
import { GraduationCap } from "lucide-react";

export function Education() {
  return (
    <section id="education" className="relative py-28 sm:py-36">
      <Container>
        <SectionHeading
          eyebrow="Education"
          title="Academic background"
          description="The foundation behind the code."
        />

        <div className="relative mt-14 pl-8 sm:pl-10">
          <div className="absolute left-[11px] top-2 bottom-2 w-px bg-gradient-to-b from-indigo-400 via-violet-400 to-transparent sm:left-[15px]" />
          <div className="flex flex-col gap-8">
            {EDUCATION.map((edu, i) => (
              <motion.div
                key={edu.title}
                initial={{ opacity: 0, x: -16 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="relative rounded-4xl border border-black/[0.06] bg-white/70 p-6 shadow-card backdrop-blur-xl transition-all hover:-translate-y-1 hover:shadow-glow sm:p-7"
              >
                <span
                  className={`absolute -left-8 top-7 flex h-6 w-6 items-center justify-center rounded-full border-2 border-white shadow-soft sm:-left-10 ${
                    edu.current ? "bg-grad-primary" : "bg-slate-300"
                  }`}
                >
                  <GraduationCap size={13} className="text-white" />
                </span>

                <div className="flex flex-wrap items-center justify-between gap-2">
                  <p className="font-mono text-xs uppercase tracking-wider text-indigo-500">
                    {edu.period}
                  </p>
                  {edu.current && (
                    <span className="rounded-full bg-emerald-50 px-3 py-1 text-[11px] font-medium text-emerald-600">
                      In Progress
                    </span>
                  )}
                </div>
                <h3 className="mt-2 font-display text-lg font-semibold text-ink">
                  {edu.title}
                </h3>
                <p className="text-sm text-slate-450">{edu.org}</p>
                <p className="mt-3 max-w-2xl text-sm leading-relaxed text-slate-450">
                  {edu.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
