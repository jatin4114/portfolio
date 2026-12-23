"use client";

import * as React from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, Play } from "lucide-react";
import { projects, type Project } from "@/constants/portfolio";
import { CaseStudy } from "@/components/case-study";
import { ProjectMedia } from "@/components/project-media";
import { Reveal } from "@/components/reveal";
import { SectionHeader } from "@/components/section-header";
import { PhotoTrail } from "@/components/effects/photo-trail";
import { cn } from "@/lib/utils";

function CinemaCard({
  project,
  index,
  featured,
  wide,
  onOpen,
}: {
  project: Project;
  index: number;
  featured?: boolean;
  /** spans the whole row: wide like the featured card, with the normal title size */
  wide?: boolean;
  onOpen: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onOpen}
      aria-haspopup="dialog"
      aria-label={`Open ${project.title} case study`}
      data-cursor="View"
      className="group block w-full text-left"
    >
      <motion.div
        layoutId={`media-${project.slug}`}
        transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        className={cn(
          "relative overflow-hidden rounded-[1.5rem] border border-border bg-card sm:rounded-[2rem]",
          featured || wide ? "aspect-[4/5] sm:aspect-video lg:aspect-[21/10]" : "aspect-[4/5] sm:aspect-[4/3]"
        )}
      >
        {/* media scales on hover; the layout element itself stays still */}
        <div className="absolute inset-0 transition-transform duration-[900ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04]">
          <ProjectMedia project={project} priority={featured} />
        </div>
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-black/10" />
        <div
          className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
          style={{ boxShadow: `inset 0 0 0 2px ${project.accent}` }}
        />

        <div className="absolute inset-x-0 top-0 flex items-center justify-between p-5 sm:p-7">
          <span className="label liquid-glass liquid-glass-dark rounded-full px-3 py-1.5 text-white">
            <span style={{ color: project.accent }}>{String(index + 1).padStart(2, "0")}</span> · {project.kind}
          </span>
          <span className="flex h-11 w-11 items-center justify-center rounded-full bg-white/90 text-black transition-transform duration-500 group-hover:rotate-45 group-hover:scale-110">
            <ArrowUpRight className="h-5 w-5" />
          </span>
        </div>

        <div className="absolute inset-x-0 bottom-0 p-5 text-white sm:p-8">
          <h3
            className={cn(
              "font-display font-semibold leading-[0.95]",
              featured ? "text-4xl sm:text-6xl lg:text-7xl" : "text-3xl sm:text-5xl"
            )}
          >
            {project.title}
          </h3>
          <p className="mt-3 max-w-xl text-sm text-white/75 sm:text-base">{project.tagline}</p>
          <span className="label mt-5 inline-flex items-center gap-2 text-white/80">
            {project.video ? (
              <Play className="h-3 w-3 fill-current" style={{ color: project.accent }} />
            ) : (
              <ArrowUpRight className="h-3 w-3" style={{ color: project.accent }} />
            )}
            {project.video ? "Watch case study" : "Read case study"}
          </span>
        </div>
      </motion.div>

      <ul className="mt-4 flex flex-wrap gap-2">
        {project.stack.map((s) => (
          <li key={s} className="rounded-full border border-border px-3 py-1 text-xs text-muted-foreground">
            {s}
          </li>
        ))}
      </ul>
    </button>
  );
}

export function ProjectsSection() {
  const [openIndex, setOpenIndex] = React.useState<number | null>(null);
  const close = React.useCallback(() => setOpenIndex(null), []);
  const next = React.useCallback(
    () => setOpenIndex((i) => (i === null ? null : (i + 1) % projects.length)),
    []
  );

  const [featured, ...rest] = projects;

  return (
    <section id="projects" className="overflow-x-clip py-24 sm:py-32">
      <div className="section-padding mx-auto max-w-[90rem]">
        <div className="relative flex min-h-[24rem] flex-col gap-8 py-10 lg:flex-row lg:items-center lg:justify-between">
          <PhotoTrail />
          <SectionHeader index="04" title="Selected work" heading="Things I've built, broken and rebuilt better." />
          <p className="max-w-sm text-muted-foreground">
            Each project opens into a short case study: the problem, the approach, the outcome and the stack, with a
            walkthrough video where there is one.
          </p>
        </div>

        <div className="mt-14 space-y-10 sm:mt-20">
          <Reveal>
            <CinemaCard project={featured} index={0} featured onOpen={() => setOpenIndex(0)} />
          </Reveal>
          <div className="grid gap-10 md:grid-cols-2">
            {rest.map((p, i) => {
              const wide = rest.length % 2 === 1 && i === rest.length - 1;
              return (
                <Reveal key={p.slug} delay={(i % 2) * 0.1} className={wide ? "md:col-span-2" : undefined}>
                  <CinemaCard project={p} index={i + 1} wide={wide} onOpen={() => setOpenIndex(i + 1)} />
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>

      <CaseStudy
        project={openIndex === null ? null : projects[openIndex]}
        index={openIndex ?? 0}
        total={projects.length}
        onClose={close}
        onNext={next}
      />
    </section>
  );
}
