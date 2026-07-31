"use client";

import { SITE } from "@/lib/data";
import { motion } from "framer-motion";
import { ArrowUp, Github, Linkedin, Mail } from "lucide-react";

export function Footer() {
  return (
    <footer className="relative border-t border-black/[0.06] py-10">
      <div className="mx-auto flex w-full max-w-6xl flex-col items-center gap-6 px-6 sm:flex-row sm:justify-between sm:px-8">
        <p className="text-sm text-slate-450">
          © {new Date().getFullYear()} {SITE.name}. Built with Next.js &amp;
          Tailwind CSS.
        </p>

        <div className="flex items-center gap-3">
          <a
            href={SITE.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-black/10 text-ink/60 transition-all hover:-translate-y-1 hover:border-indigo-300 hover:text-indigo-600"
          >
            <Github size={16} />
          </a>
          <a
            href={SITE.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-black/10 text-ink/60 transition-all hover:-translate-y-1 hover:border-indigo-300 hover:text-indigo-600"
          >
            <Linkedin size={16} />
          </a>
          <a
            href={`mailto:${SITE.email}`}
            aria-label="Email"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-black/10 text-ink/60 transition-all hover:-translate-y-1 hover:border-indigo-300 hover:text-indigo-600"
          >
            <Mail size={16} />
          </a>

          <motion.a
            href="#top"
            aria-label="Back to top"
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.95 }}
            className="ml-1 flex h-10 w-10 items-center justify-center rounded-full bg-grad-primary text-white shadow-soft"
          >
            <ArrowUp size={16} />
          </motion.a>
        </div>
      </div>
    </footer>
  );
}
