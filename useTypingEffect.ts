"use client";

import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ABOUT_TIMELINE, SITE } from "@/lib/data";
import { motion } from "framer-motion";
import { Brain, Code2, Layers, Sparkles } from "lucide-react";

const PILLARS = [
  { icon: Code2, label: "Frontend", desc: "Interfaces that feel effortless" },
  { icon: Layers, label: "Backend", desc: "Systems that hold up under load" },
  { icon: Brain, label: "Artificial Intelligence", desc: "Applied, not academic" },
  { icon: Sparkles, label: "Problem Solving", desc: "DSA-sharp, product-minded" },
];

export function About() {
  return (
    <section id="about" className="relative py-28 sm:py-36">
      <Container>
        <SectionHeading
          eyebrow="About Me"
          title="A developer who ships, not just plans"
          description={SITE.about}
        />

        <div className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-4">
          {PILLARS.map((p, i) => (
            <motion.div
              key={p.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="group rounded-3xl border border-black/[0.06] bg-white/70 p-5 shadow-card backdrop-blur-xl transition-all hover:-translate-y-1 hover:shadow-glow"
            >
              <div className="mb-3 inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-grad-soft text-indigo-600">
                <p.icon size={18} />
              </div>
              <p className="font-medium text-ink">{p.label}</p>
              <p className="mt-1 text-xs leading-relaxed text-slate-450">
                {p.desc}
              </p>
            </motion.div>
          ))}
        </div>

        <div className="mt-20">
          <h3 className="mb-10 font-display text-xl font-semibold text-ink">
            My journey so far
          </h3>
          <div className="relative pl-8">
            <div className="absolute left-[7px] top-2 bottom-2 w-px bg-gradient-to-b from-indigo-400 via-violet-400 to-transparent" />
            <div className="flex flex-col gap-10">
              {ABOUT_TIMELINE.map((entry, i) => (
                <motion.div
                  key={entry.title}
                  initial={{ opacity: 0, x: -16 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.08 }}
                  className="relative"
                >
                  <span
                    className={`absolute -left-8 top-1 flex h-4 w-4 items-center justify-center rounded-full border-2 border-white shadow-soft ${
                      entry.current ? "bg-grad-primary" : "bg-slate-300"
                    }`}
                  />
                  <p className="font-mono text-xs uppercase tracking-wider text-indigo-500">
                    {entry.period}
                  </p>
                  <p className="mt-1 font-medium text-ink">{entry.title}</p>
                  <p className="text-sm text-slate-450">{entry.org}</p>
                  <p className="mt-2 max-w-xl text-sm leading-relaxed text-slate-450">
                    {entry.description}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
