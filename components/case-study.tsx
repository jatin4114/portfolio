"use client";

import * as React from "react";
import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowUpRight, Github } from "lucide-react";
import type { Project } from "@/constants/portfolio";
import { ProjectMedia } from "@/components/project-media";
import { Reveal } from "@/components/reveal";
import { ScrollWords } from "@/components/scroll-words";
import { useMotionOk } from "@/components/effects/use-motion-ok";

type Props = { project: Project; index: number; total: number };

/**
 * One project, laid out in the page. It starts as a card and opens by itself as you
 * scroll into it: the picture grows to full width, the title lifts off it, and the
 * case study follows underneath. There is nothing to click and nothing to close.
 */
export function CaseStudyChapter({ project, index, total }: Props) {
  const mediaRef = React.useRef<HTMLDivElement>(null);
  const motionOk = useMotionOk();
  const { scrollYProgress } = useScroll({ target: mediaRef, offset: ["start 0.95", "start 0.1"] });
  const scale = useTransform(scrollYProgress, [0, 1], [0.82, 1]);
  const overlay = useTransform(scrollYProgress, [0.45, 0.9], [1, 0]);
  const num = String(index + 1).padStart(2, "0");

  return (
    <article id={`case-${project.slug}`} aria-label={`${project.title} case study`} className="scroll-mt-24">
      <div className="mb-6 flex items-center justify-between">
        <span className="label text-muted-foreground">
          <span style={{ color: project.accent }}>Case study</span> · {num} / {String(total).padStart(2, "0")}
        </span>
        <span className="h-px flex-1 bg-border ml-6" />
      </div>

      <motion.div
        ref={mediaRef}
        style={motionOk ? { scale } : undefined}
        className="relative aspect-[4/5] origin-center overflow-hidden rounded-[1.5rem] border border-border bg-card sm:aspect-video sm:rounded-[2rem]"
      >
        <ProjectMedia project={project} controls playInView priority={index === 0} />
        <motion.div
          aria-hidden
          style={motionOk ? { opacity: overlay } : { opacity: 0 }}
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-black/10"
        >
          <div className="absolute inset-x-0 bottom-0 p-5 text-white sm:p-8">
            <p className="label" style={{ color: project.accent }}>
              {num} · {project.kind}
            </p>
            <h3 className="font-display mt-3 text-4xl font-semibold leading-[0.95] sm:text-6xl lg:text-7xl">
              {project.title}
            </h3>
          </div>
        </motion.div>
      </motion.div>

      <div className="mt-10 grid gap-12 pb-6 lg:grid-cols-[1.4fr_0.8fr]">
        <div className="space-y-10">
          <Reveal>
            <p className="label" style={{ color: project.accent }}>
              {project.kind}
            </p>
            <h3 className="font-display mt-4 text-5xl font-semibold leading-[0.95] sm:text-7xl">{project.title}</h3>
            <p className="font-serif-italic mt-5 text-2xl text-muted-foreground sm:text-3xl">{project.tagline}</p>
          </Reveal>

          <section>
            <h4 className="label text-muted-foreground">The problem</h4>
            <ScrollWords text={project.caseStudy.problem} className="mt-4 text-lg leading-relaxed sm:text-xl" dim={0.22} />
          </section>

          <section>
            <h4 className="label text-muted-foreground">The approach</h4>
            <ol className="mt-4 space-y-4">
              {project.caseStudy.approach.map((step, i) => (
                <li key={i} className="flex gap-5 border-t border-border pt-4 text-base leading-relaxed sm:text-lg">
                  <span className="label mt-1.5 shrink-0" style={{ color: project.accent }}>
                    0{i + 1}
                  </span>
                  <ScrollWords text={step} className="text-muted-foreground" dim={0.25} />
                </li>
              ))}
            </ol>
          </section>

          <section>
            <h4 className="label text-muted-foreground">The outcome</h4>
            <ScrollWords text={project.caseStudy.outcome} className="mt-4 text-lg leading-relaxed sm:text-xl" dim={0.22} />
          </section>
        </div>

        <aside className="space-y-8 lg:sticky lg:top-24 lg:self-start">
          {project.rebuild ? (
            <div>
              <h4 className="label text-muted-foreground">Live demo</h4>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{project.rebuild}</p>
            </div>
          ) : null}
          {project.team ? (
            <div>
              <h4 className="label text-muted-foreground">Context</h4>
              <p className="mt-3">{project.team}</p>
            </div>
          ) : null}
          <div>
            <h4 className="label text-muted-foreground">Stack</h4>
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
        </aside>
      </div>
    </article>
  );
}
