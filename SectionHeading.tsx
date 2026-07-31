"use client";

import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SKILLS } from "@/lib/data";
import { motion } from "framer-motion";
import { Database, Layout, Server, Wrench } from "lucide-react";

const ICONS = { layout: Layout, server: Server, database: Database, wrench: Wrench };

export function Skills() {
  return (
    <section id="skills" className="relative py-28 sm:py-36">
      <Container>
        <SectionHeading
          eyebrow="Skills"
          title="Tools I reach for every day"
          description="A practical toolkit spanning interfaces, servers, data, and the workflow that ties it together."
        />

        <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2">
          {SKILLS.map((group, gi) => {
            const Icon = ICONS[group.icon as keyof typeof ICONS];
            return (
              <motion.div
                key={group.category}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.55, delay: gi * 0.08 }}
                className="group rounded-4xl border border-black/[0.06] bg-white/70 p-7 shadow-card backdrop-blur-xl transition-all hover:-translate-y-1 hover:shadow-glow"
              >
                <div className="mb-6 flex items-center gap-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-grad-primary text-white shadow-soft">
                    <Icon size={18} />
                  </div>
                  <h3 className="font-display text-lg font-semibold text-ink">
                    {group.category}
                  </h3>
                </div>

                <div className="flex flex-col gap-4">
                  {group.skills.map((skill, si) => (
                    <div key={skill.name}>
                      <div className="mb-1.5 flex items-center justify-between text-sm">
                        <span className="font-medium text-ink/80">
                          {skill.name}
                        </span>
                        <span className="font-mono text-xs text-slate-450">
                          {skill.level}%
                        </span>
                      </div>
                      <div className="h-1.5 w-full overflow-hidden rounded-full bg-black/[0.05]">
                        <motion.div
                          initial={{ width: 0 }}
                          whileInView={{ width: `${skill.level}%` }}
                          viewport={{ once: true }}
                          transition={{
                            duration: 0.9,
                            delay: 0.15 + si * 0.06,
                            ease: [0.16, 1, 0.3, 1],
                          }}
                          className="h-full rounded-full bg-grad-primary"
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
