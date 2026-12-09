"use client";

import * as React from "react";
import { motion, useScroll, useTransform, type MotionValue } from "framer-motion";
import { nowItems, services } from "@/constants/portfolio";
import { Reveal } from "@/components/reveal";
import { ScrollWords } from "@/components/scroll-words";
import { SectionHeader } from "@/components/section-header";
import { useMotionOk } from "@/components/effects/use-motion-ok";

function ServiceCard({ title, text, index }: { title: string; text: string; index: number }) {
  const ref = React.useRef<HTMLDivElement>(null);
  const onMove = (e: React.PointerEvent) => {
    const r = ref.current?.getBoundingClientRect();
    if (!r || !ref.current) return;
    ref.current.style.setProperty("--mx", `${e.clientX - r.left}px`);
    ref.current.style.setProperty("--my", `${e.clientY - r.top}px`);
  };
  return (
    <div
      ref={ref}
      onPointerMove={onMove}
      className="group relative flex h-full flex-col overflow-hidden rounded-3xl border border-border bg-card p-7 transition-colors hover:border-accent/50 sm:p-8"
    >
      <div className="spotlight pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
      <div className="relative flex h-full flex-col">
        <span className="label text-accent">0{index + 1}</span>
        <h3 className="font-display mt-10 text-3xl font-semibold leading-tight">{title}</h3>
        <ScrollWords text={text} className="mt-4 leading-relaxed text-muted-foreground" dim={0.3} />
      </div>
    </div>
  );
}

/** The closed cover of a service "book": it swings open on its left edge as you scroll. */
function Cover({ title, index, progress }: { title: string; index: number; progress: MotionValue<number> }) {
  const start = index * 0.22;
  const rotateY = useTransform(progress, [start, start + 0.55], [0, -125]);
  const opacity = useTransform(progress, [start + 0.38, start + 0.55], [1, 0]);
  return (
    <motion.div
      aria-hidden
      style={{ rotateY, opacity, transformOrigin: "left center", backfaceVisibility: "hidden" }}
      className="pointer-events-none absolute inset-0 z-10 flex flex-col justify-between overflow-hidden rounded-3xl bg-accent p-7 text-accent-foreground shadow-2xl sm:p-8"
    >
      <span className="absolute inset-y-0 left-0 w-6 bg-gradient-to-r from-black/30 to-transparent" />
      <span className="font-serif-italic text-8xl leading-none">0{index + 1}</span>
      <span className="font-display text-4xl font-semibold leading-[0.98]">{title}</span>
    </motion.div>
  );
}

export function NowSection() {
  const books = React.useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: books, offset: ["start 0.75", "start 0.2"] });
  const motionOk = useMotionOk();

  return (
    <section id="now" className="py-24 sm:py-32">
      <div className="section-padding mx-auto max-w-[90rem] space-y-14">
        <SectionHeader index="02" title="Now & services" heading="What I'm doing now, and how I can help." />

        <Reveal>
          <div className="grid gap-px overflow-hidden rounded-3xl border border-border bg-border md:grid-cols-3">
            {nowItems.map((n) => (
              <div key={n.label} className="bg-background p-7 sm:p-8">
                <p className="label flex items-center gap-2 text-muted-foreground">
                  <span className="pulse-dot h-1.5 w-1.5 rounded-full bg-accent" />
                  {n.label}
                </p>
                <ScrollWords text={n.text} className="mt-5 text-lg leading-snug sm:text-xl" dim={0.25} />
              </div>
            ))}
          </div>
        </Reveal>

        <div ref={books} className="grid gap-5 md:grid-cols-3">
          {services.map((s, i) => (
            <Reveal key={s.title} delay={i * 0.08} className="h-full">
              <div className="relative h-full min-h-[19rem]" style={{ perspective: 1600 }}>
                <ServiceCard {...s} index={i} />
                {motionOk ? <Cover title={s.title} index={i} progress={scrollYProgress} /> : null}
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
