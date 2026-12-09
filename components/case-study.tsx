"use client";

import * as React from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, ArrowUpRight, Github, X } from "lucide-react";
import type { Project } from "@/constants/portfolio";
import { ProjectMedia } from "@/components/project-media";
import { getLenis } from "@/components/smooth-scroll";

type CaseStudyProps = {
  project: Project | null;
  index: number;
  total: number;
  onClose: () => void;
  onNext: () => void;
};

const ease = [0.16, 1, 0.3, 1] as const;

export function CaseStudy({ project, index, total, onClose, onNext }: CaseStudyProps) {
  const closeRef = React.useRef<HTMLButtonElement>(null);
  const panelRef = React.useRef<HTMLDivElement>(null);
  const open = !!project;

  // lock page scroll, wire Esc, move focus into the dialog
  React.useEffect(() => {
    if (!open) return;
    const lenis = getLenis();
    lenis?.stop();
    const prev = document.documentElement.style.overflow;
    document.documentElement.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    const t = window.setTimeout(() => closeRef.current?.focus(), 50);
    return () => {
      lenis?.start();
      document.documentElement.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
      window.clearTimeout(t);
    };
  }, [open, onClose]);

  // scroll the panel back to top when switching project
  React.useEffect(() => {
    panelRef.current?.scrollTo({ top: 0 });
  }, [project?.slug]);

  return (
    <AnimatePresence>
      {project ? (
        <motion.div
          key="case-study"
          className="fixed inset-0 z-[150]"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          role="dialog"
          aria-modal="true"
          aria-label={`${project.title} case study`}
        >
          <div className="absolute inset-0 bg-background/85 backdrop-blur-xl" onClick={onClose} />

          <div ref={panelRef} data-lenis-prevent className="relative h-full overflow-y-auto overscroll-contain">
            <div className="section-padding mx-auto max-w-6xl py-6 sm:py-10">
              <div className="sticky top-0 z-10 -mx-2 mb-6 flex items-center justify-between bg-background/60 px-2 py-3 backdrop-blur-md">
                <span className="label text-muted-foreground">
                  <span style={{ color: project.accent }}>Case study</span> · {String(index + 1).padStart(2, "0")} /{" "}
                  {String(total).padStart(2, "0")}
                </span>
                <button
                  ref={closeRef}
                  type="button"
                  onClick={onClose}
                  aria-label="Close case study"
                  className="flex h-11 w-11 items-center justify-center rounded-full border border-border bg-background transition hover:border-foreground"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <motion.div
                layoutId={`media-${project.slug}`}
                className="relative aspect-video overflow-hidden rounded-[1.5rem] border border-border bg-card sm:rounded-[2rem]"
                transition={{ duration: 0.7, ease }}
              >
                <ProjectMedia project={project} controls priority />
              </motion.div>

              <motion.div
                key={project.slug}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.2, ease }}
                className="mt-10 grid gap-12 pb-16 lg:grid-cols-[1.4fr_0.8fr]"
              >
                <div className="space-y-10">
                  <div>
                    <p className="label" style={{ color: project.accent }}>
                      {project.kind}
                    </p>
                    <h2 className="font-display mt-4 text-5xl font-semibold leading-[0.95] sm:text-7xl">
                      {project.title}
                    </h2>
                    <p className="font-serif-italic mt-5 text-2xl text-muted-foreground sm:text-3xl">{project.tagline}</p>
                  </div>

                  <section>
                    <h3 className="label text-muted-foreground">The problem</h3>
                    <p className="mt-4 text-lg leading-relaxed sm:text-xl">{project.caseStudy.problem}</p>
                  </section>

                  <section>
                    <h3 className="label text-muted-foreground">The approach</h3>
                    <ol className="mt-4 space-y-4">
                      {project.caseStudy.approach.map((step, i) => (
                        <li key={i} className="flex gap-5 border-t border-border pt-4 text-base leading-relaxed sm:text-lg">
                          <span className="label mt-1.5 shrink-0" style={{ color: project.accent }}>
                            0{i + 1}
                          </span>
                          <span className="text-muted-foreground">{step}</span>
                        </li>
                      ))}
                    </ol>
                  </section>

                  <section>
                    <h3 className="label text-muted-foreground">The outcome</h3>
                    <p className="mt-4 text-lg leading-relaxed sm:text-xl">{project.caseStudy.outcome}</p>
                  </section>
                </div>

                <aside className="space-y-8 lg:sticky lg:top-24 lg:self-start">
                  {project.rebuild ? (
                    <div>
                      <h3 className="label text-muted-foreground">Live demo</h3>
                      <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{project.rebuild}</p>
                    </div>
                  ) : null}
                  {project.team ? (
                    <div>
                      <h3 className="label text-muted-foreground">Context</h3>
                      <p className="mt-3">{project.team}</p>
                    </div>
                  ) : null}
                  <div>
                    <h3 className="label text-muted-foreground">Stack</h3>
                    <ul className="mt-3 flex flex-wrap gap-2">
                      {project.stack.map((s) => (
                        <li key={s} className="rounded-full border border-border px-3.5 py-1.5 text-sm">
                          {s}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="flex flex-col gap-3">
                    {project.live ? (
                      <Link
                        href={project.live}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center justify-between rounded-full px-6 py-4 text-sm font-semibold text-[#07070a]"
                        style={{ background: project.accent }}
                      >
                        Open live demo <ArrowUpRight className="h-4 w-4" />
                      </Link>
                    ) : (
                      <span className="inline-flex items-center justify-between rounded-full border border-dashed border-border px-6 py-4 text-sm text-muted-foreground">
                        Live demo deploying soon
                      </span>
                    )}
                    <Link
                      href={project.github}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center justify-between rounded-full border border-border px-6 py-4 text-sm font-semibold transition hover:border-foreground"
                    >
                      <span className="flex items-center gap-2">
                        <Github className="h-4 w-4" /> Source code
                      </span>
                      <ArrowUpRight className="h-4 w-4" />
                    </Link>
                  </div>
                  {total > 1 ? (
                    <button
                      type="button"
                      onClick={onNext}
                      className="group flex w-full items-center justify-between border-t border-border pt-6 text-left"
                    >
                      <span>
                        <span className="label block text-muted-foreground">Next case study</span>
                      </span>
                      <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
                    </button>
                  ) : null}
                </aside>
              </motion.div>
            </div>
          </div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
