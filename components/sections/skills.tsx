"use client";

import * as React from "react";
import { ScrollWords } from "@/components/scroll-words";
import { motion, useScroll, useTransform, type MotionValue } from "framer-motion";
import { skillGroups } from "@/constants/portfolio";
import { SectionHeader } from "@/components/section-header";
import { cn } from "@/lib/utils";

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
      <ScrollWords
        text={g.blurb}
        dim={0.3}
        className={cn("mt-4 text-muted-foreground", featured ? "max-w-xl text-lg" : "text-base")}
      />

      <motion.ul
        className="flex flex-wrap gap-2 pt-8"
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

/** True when the screen is big enough to pin cards on top of each other. */
function useDeck() {
  const query = "(min-width: 1024px) and (min-height: 640px) and (prefers-reduced-motion: no-preference)";
  return React.useSyncExternalStore(
    (cb) => {
      const q = window.matchMedia(query);
      q.addEventListener("change", cb);
      return () => q.removeEventListener("change", cb);
    },
    () => window.matchMedia(query).matches,
    () => false
  );
}

/** One card of the deck: it pins near the top, then shrinks back as later cards land on it. */
function DeckCard({
  g,
  i,
  deck,
  progress,
}: {
  g: (typeof skillGroups)[number];
  i: number;
  deck: boolean;
  progress: MotionValue<number>;
}) {
  const n = skillGroups.length;
  const scale = useTransform(progress, [i / n, 1], [1, 1 - (n - 1 - i) * 0.035]);
  const filter = useTransform(progress, [i / n, 1], ["brightness(1)", `brightness(${1 - (n - 1 - i) * 0.07})`]);
  return (
    <div className={deck ? "sticky" : undefined} style={deck ? { top: `${6.5 + i * 1.1}rem` } : undefined}>
      <motion.div
        style={deck ? { scale, filter, transformOrigin: "50% 0%" } : undefined}
        className={cn(deck && "h-[20rem]")}
      >
        <SkillTile g={g} i={i} />
      </motion.div>
    </div>
  );
}

export function SkillsSection() {
  const stack = React.useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: stack, offset: ["start 0.15", "end 0.85"] });
  const deck = useDeck();

  return (
    <section id="skills" className="py-24 sm:py-32">
      <div className="section-padding mx-auto max-w-[90rem] space-y-14">
        <SectionHeader index="03" title="Skills" heading="Tools I reach for to ship ideas end to end." />

        <div ref={stack} className={cn("flex flex-col", deck ? "gap-[18vh]" : "gap-5")}>
          {skillGroups.map((g, i) => (
            <DeckCard key={g.title} g={g} i={i} deck={deck} progress={scrollYProgress} />
          ))}
        </div>
      </div>
    </section>
  );
}
