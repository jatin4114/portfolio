"use client";

import * as React from "react";
import { motion } from "framer-motion";
import { skillGroups } from "@/constants/portfolio";
import { Reveal } from "@/components/reveal";
import { SectionHeader } from "@/components/section-header";
import { cn } from "@/lib/utils";

const SPAN = { 2: "lg:col-span-2", 3: "lg:col-span-3", 4: "lg:col-span-4" } as const;
const ease = [0.16, 1, 0.3, 1] as const;

/** Card shell with a pointer-following spotlight. */
function Tile({ children, className, featured }: { children: React.ReactNode; className?: string; featured?: boolean }) {
  const ref = React.useRef<HTMLDivElement>(null);
  const onMove = (e: React.PointerEvent) => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    el.style.setProperty("--mx", `${e.clientX - r.left}px`);
    el.style.setProperty("--my", `${e.clientY - r.top}px`);
  };
  return (
    <div
      ref={ref}
      onPointerMove={onMove}
      className={cn(
        "group relative h-full overflow-hidden rounded-3xl border border-border bg-card p-7 transition-colors hover:border-accent/50 sm:p-9",
        featured && "bg-[linear-gradient(140deg,color-mix(in_srgb,var(--accent)_9%,var(--card))_0%,var(--card)_55%)]",
        className
      )}
    >
      <div className="spotlight pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
      <div className="relative flex h-full flex-col">{children}</div>
    </div>
  );
}

function SkillTile({ g, i }: { g: (typeof skillGroups)[number]; i: number }) {
  const featured = g.span === 4;
  return (
    <Tile featured={featured}>
      <div className="flex items-start justify-between gap-6">
        <h3 className={cn("font-display font-semibold leading-none", featured ? "text-4xl sm:text-5xl" : "text-3xl")}>{g.title}</h3>
        <span className="label shrink-0 text-muted-foreground">
          {String(i + 1).padStart(2, "0")} / {String(skillGroups.length).padStart(2, "0")}
        </span>
      </div>
      <p className={cn("mt-4 text-muted-foreground", featured ? "max-w-xl text-lg" : "text-base")}>{g.blurb}</p>

      <motion.ul
        className="mt-auto flex flex-wrap gap-2 pt-8"
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.4 }}
        variants={{ show: { transition: { staggerChildren: 0.035 } } }}
      >
        {g.core.map((s) => (
          <motion.li
            key={s}
            variants={{ hidden: { opacity: 0, y: 10 }, show: { opacity: 1, y: 0, transition: { duration: 0.5, ease } } }}
            className="flex items-center gap-2 rounded-full bg-accent px-4 py-2 text-sm font-medium text-accent-foreground"
          >
            {s}
          </motion.li>
        ))}
        {g.items.map((s) => (
          <motion.li
            key={s}
            variants={{ hidden: { opacity: 0, y: 10 }, show: { opacity: 1, y: 0, transition: { duration: 0.5, ease } } }}
            className="rounded-full border border-border bg-background/60 px-4 py-2 text-sm text-muted-foreground transition-colors hover:border-accent hover:text-foreground"
          >
            {s}
          </motion.li>
        ))}
      </motion.ul>
    </Tile>
  );
}

export function SkillsSection() {
  return (
    <section id="skills" className="py-24 sm:py-32">
      <div className="section-padding mx-auto max-w-[90rem] space-y-14">
        <SectionHeader index="03" title="Skills" heading="Tools I reach for to ship ideas end to end." />

        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-6">
          {skillGroups.map((g, i) => (
            <Reveal key={g.title} delay={(i % 3) * 0.06} className={cn(SPAN[g.span], g.span === 4 && "md:col-span-2")}>
              <SkillTile g={g} i={i} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
