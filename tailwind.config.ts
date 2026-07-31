"use client";

import { FloatingBlobs } from "@/components/FloatingBlobs";
import { LinkButton } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { useTypingEffect } from "@/hooks/useTypingEffect";
import { SITE } from "@/lib/data";
import { motion } from "framer-motion";
import { ArrowDown, Download, Github, Linkedin, Mail } from "lucide-react";

const container = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.12, delayChildren: 0.1 },
  },
};

const item = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] as const } },
};

export function Hero() {
  const typed = useTypingEffect({ words: SITE.roles });

  return (
    <section
      id="top"
      className="relative flex min-h-[100svh] items-center overflow-hidden pt-28"
    >
      <FloatingBlobs />
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-grid-fade"
      />

      <Container>
        <motion.div
          variants={container}
          initial="hidden"
          animate="show"
          className="mx-auto flex max-w-3xl flex-col items-center text-center"
        >
          <motion.div
            variants={item}
            className="mb-6 inline-flex items-center gap-2 rounded-full border border-black/[0.06] bg-white/70 px-4 py-1.5 text-xs font-medium text-ink/70 shadow-soft backdrop-blur-xl"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
            </span>
            Open to new opportunities
          </motion.div>

          <motion.h1
            variants={item}
            className="font-display text-5xl font-semibold tracking-tight text-ink sm:text-6xl md:text-7xl"
          >
            Hi, I&apos;m{" "}
            <span className="bg-grad-text bg-clip-text text-transparent">
              {SITE.name}
            </span>
          </motion.h1>

          <motion.div
            variants={item}
            className="mt-5 flex h-8 items-center justify-center font-mono text-lg text-ink/70 sm:text-xl"
          >
            <span className="text-indigo-500">&gt;</span>
            <span className="ml-2">{typed}</span>
            <span className="ml-0.5 inline-block h-5 w-[2px] animate-blink bg-indigo-500" />
          </motion.div>

          <motion.p
            variants={item}
            className="mt-6 max-w-xl text-balance text-base leading-relaxed text-slate-450 sm:text-lg"
          >
            {SITE.tagline}
          </motion.p>

          <motion.div
            variants={item}
            className="mt-9 flex flex-wrap items-center justify-center gap-3"
          >
            <LinkButton href="/resume.pdf" external variant="primary">
              <Download size={16} />
              Download Resume
            </LinkButton>
            <LinkButton href="#contact" variant="secondary">
              <Mail size={16} />
              Contact Me
            </LinkButton>
          </motion.div>

          <motion.div
            variants={item}
            className="mt-8 flex items-center justify-center gap-3"
          >
            <a
              href={SITE.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub profile"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-black/10 bg-white/70 text-ink/70 backdrop-blur-xl transition-all hover:-translate-y-1 hover:border-indigo-300 hover:text-indigo-600 hover:shadow-soft"
            >
              <Github size={18} />
            </a>
            <a
              href={SITE.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn profile"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-black/10 bg-white/70 text-ink/70 backdrop-blur-xl transition-all hover:-translate-y-1 hover:border-indigo-300 hover:text-indigo-600 hover:shadow-soft"
            >
              <Linkedin size={18} />
            </a>
          </motion.div>
        </motion.div>
      </Container>

      <motion.a
        href="#about"
        aria-label="Scroll to About section"
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-8 left-1/2 flex h-10 w-10 -translate-x-1/2 items-center justify-center rounded-full border border-black/10 bg-white/70 text-ink/60 backdrop-blur-xl"
      >
        <ArrowDown size={16} />
      </motion.a>
    </section>
  );
}
