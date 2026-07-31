"use client";

import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SITE } from "@/lib/data";
import type { GithubRepo, GithubUser } from "@/types";
import { motion } from "framer-motion";
import { BookOpen, ExternalLink, Github, Star, Users } from "lucide-react";
import Image from "next/image";
import { useEffect, useState } from "react";

type Status = "loading" | "success" | "error";

export function GithubStats() {
  const [user, setUser] = useState<GithubUser | null>(null);
  const [repos, setRepos] = useState<GithubRepo[]>([]);
  const [status, setStatus] = useState<Status>("loading");

  useEffect(() => {
    let cancelled = false;

    async function load() {
      try {
        const [userRes, reposRes] = await Promise.all([
          fetch(`https://api.github.com/users/${SITE.githubUsername}`),
          fetch(
            `https://api.github.com/users/${SITE.githubUsername}/repos?sort=updated&per_page=6`
          ),
        ]);

        if (!userRes.ok || !reposRes.ok) throw new Error("GitHub API error");

        const userData: GithubUser = await userRes.json();
        const reposData: GithubRepo[] = await reposRes.json();

        if (!cancelled) {
          setUser(userData);
          setRepos(reposData.filter((r) => !r.fork).slice(0, 4));
          setStatus("success");
        }
      } catch {
        if (!cancelled) setStatus("error");
      }
    }

    load();
    return () => {
      cancelled = true;
    };
  }, []);

  const totalStars = repos.reduce((sum, r) => sum + r.stargazers_count, 0);
  const languages = Array.from(
    new Set(repos.map((r) => r.language).filter(Boolean))
  ) as string[];

  return (
    <section id="github" className="relative py-28 sm:py-36">
      <Container>
        <SectionHeading
          eyebrow="GitHub"
          title="What I'm building in public"
          description="Live stats pulled straight from my GitHub profile."
        />

        <div className="mt-14 grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,340px)_1fr]">
          {/* Profile card */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55 }}
            className="rounded-4xl border border-black/[0.06] bg-white/70 p-7 shadow-card backdrop-blur-xl"
          >
            {status === "loading" && (
              <div className="animate-pulse space-y-4">
                <div className="h-20 w-20 rounded-full bg-black/[0.06]" />
                <div className="h-4 w-2/3 rounded bg-black/[0.06]" />
                <div className="h-3 w-full rounded bg-black/[0.06]" />
                <div className="h-3 w-5/6 rounded bg-black/[0.06]" />
              </div>
            )}

            {status === "error" && (
              <div className="flex flex-col items-center py-6 text-center">
                <Github className="mb-3 text-indigo-500" size={28} />
                <p className="text-sm text-slate-450">
                  Live data is momentarily unavailable — view the profile
                  directly on GitHub.
                </p>
                <a
                  href={SITE.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 inline-flex items-center gap-1.5 rounded-full bg-grad-primary px-4 py-2 text-xs font-medium text-white"
                >
                  Visit GitHub <ExternalLink size={13} />
                </a>
              </div>
            )}

            {status === "success" && user && (
              <div className="flex flex-col items-center text-center">
                <div className="relative h-20 w-20 overflow-hidden rounded-full border-2 border-white shadow-soft">
                  <Image
                    src={user.avatar_url}
                    alt={`${user.login} avatar`}
                    fill
                    sizes="80px"
                    className="object-cover"
                  />
                </div>
                <p className="mt-4 font-display text-lg font-semibold text-ink">
                  {user.name || user.login}
                </p>
                <p className="font-mono text-xs text-indigo-500">
                  @{user.login}
                </p>
                {user.bio && (
                  <p className="mt-2 text-sm text-slate-450">{user.bio}</p>
                )}

                <div className="mt-6 grid w-full grid-cols-3 gap-3 text-center">
                  <div className="rounded-2xl bg-indigo-50/70 py-3">
                    <p className="font-display text-lg font-semibold text-ink">
                      {user.public_repos}
                    </p>
                    <p className="text-[11px] text-slate-450">Repos</p>
                  </div>
                  <div className="rounded-2xl bg-indigo-50/70 py-3">
                    <p className="font-display text-lg font-semibold text-ink">
                      {user.followers}
                    </p>
                    <p className="text-[11px] text-slate-450">Followers</p>
                  </div>
                  <div className="rounded-2xl bg-indigo-50/70 py-3">
                    <p className="font-display text-lg font-semibold text-ink">
                      {totalStars}
                    </p>
                    <p className="text-[11px] text-slate-450">Stars</p>
                  </div>
                </div>

                <a
                  href={user.html_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-6 inline-flex items-center gap-1.5 rounded-full border border-black/10 px-4 py-2 text-xs font-medium text-ink/70 transition-colors hover:border-indigo-300 hover:bg-indigo-50 hover:text-indigo-600"
                >
                  <Github size={14} /> View Profile
                </a>
              </div>
            )}
          </motion.div>

          {/* Repos + languages */}
          <div className="flex flex-col gap-6">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.55, delay: 0.1 }}
              className="grid grid-cols-1 gap-4 sm:grid-cols-2"
            >
              {status === "loading" &&
                Array.from({ length: 4 }).map((_, i) => (
                  <div
                    key={i}
                    className="h-28 animate-pulse rounded-3xl bg-black/[0.05]"
                  />
                ))}

              {status === "success" &&
                repos.map((repo) => (
                  <a
                    key={repo.id}
                    href={repo.html_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex flex-col rounded-3xl border border-black/[0.06] bg-white/70 p-5 shadow-card backdrop-blur-xl transition-all hover:-translate-y-1 hover:shadow-glow"
                  >
                    <div className="flex items-center justify-between">
                      <p className="truncate font-medium text-ink group-hover:text-indigo-600">
                        {repo.name}
                      </p>
                      <ExternalLink
                        size={14}
                        className="shrink-0 text-slate-450"
                      />
                    </div>
                    <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-slate-450">
                      {repo.description || "No description provided."}
                    </p>
                    <div className="mt-3 flex items-center gap-4 text-[11px] text-slate-450">
                      {repo.language && (
                        <span className="inline-flex items-center gap-1">
                          <BookOpen size={12} /> {repo.language}
                        </span>
                      )}
                      <span className="inline-flex items-center gap-1">
                        <Star size={12} /> {repo.stargazers_count}
                      </span>
                    </div>
                  </a>
                ))}

              {status === "error" && (
                <div className="col-span-full flex items-center justify-center rounded-3xl border border-dashed border-black/10 p-8 text-sm text-slate-450">
                  Pinned repositories will appear here once GitHub responds.
                </div>
              )}
            </motion.div>

            {languages.length > 0 && (
              <motion.div
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.55, delay: 0.18 }}
                className="flex flex-wrap items-center gap-2 rounded-3xl border border-black/[0.06] bg-white/70 p-5 shadow-card backdrop-blur-xl"
              >
                <span className="mr-2 flex items-center gap-1.5 text-xs font-medium text-ink/70">
                  <Users size={14} /> Top languages:
                </span>
                {languages.map((lang) => (
                  <span
                    key={lang}
                    className="rounded-full bg-indigo-50/70 px-3 py-1 font-mono text-[11px] font-medium text-indigo-600"
                  >
                    {lang}
                  </span>
                ))}
              </motion.div>
            )}
          </div>
        </div>
      </Container>
    </section>
  );
}
