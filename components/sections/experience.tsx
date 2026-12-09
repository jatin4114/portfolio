"use client";

import * as React from "react";
import { motion, useMotionValue, useScroll, useSpring, useTransform, type MotionValue } from "framer-motion";
import { experiences } from "@/constants/portfolio";
import { Reveal } from "@/components/reveal";
import { ScrollWords } from "@/components/scroll-words";
import { SectionHeader } from "@/components/section-header";
import { PourCard } from "@/components/effects/pour";
import { useMotionOk } from "@/components/effects/use-motion-ok";

const RUNGS = 7;
const WHERE = [2, 5]; // which rungs carry a role, counting up from the bottom

function Rung({ at, climb }: { at: number; climb: MotionValue<number> }) {
  const lit = useTransform(climb, [at - 0.05, at], [0, 1]);
  return (
    <div className="absolute inset-x-0 h-px bg-border" style={{ bottom: `${at * 100}%` }}>
      <motion.div className="h-[3px] origin-left -translate-y-px rounded-full bg-accent" style={{ scaleX: lit }} />
    </div>
  );
}

function RoleLabel({
  at,
  climb,
  role,
  company,
  period,
}: {
  at: number;
  climb: MotionValue<number>;
  role: string;
  company: string;
  period: string;
}) {
  const opacity = useTransform(climb, [at - 0.06, at + 0.01], [0, 1]);
  const x = useTransform(climb, [at - 0.06, at + 0.01], [-18, 0]);
  return (
    <motion.div
      style={{ bottom: `${at * 100}%`, opacity, x }}
      className="absolute left-[calc(100%+1.25rem)] w-[min(70vw,26rem)] translate-y-1/2 sm:left-[calc(100%+2.5rem)]"
    >
      <p className="label text-muted-foreground">{period}</p>
      <h3 className="font-display mt-2 text-xl font-semibold leading-tight sm:text-4xl">{role}</h3>
      <p className="font-serif-italic mt-1 text-xl text-accent sm:text-2xl">{company}</p>
    </motion.div>
  );
}

/**
 * After the list has been read, the timeline's line grows a second rail and the roles
 * become rungs: keep scrolling and a marker climbs from the first role to the current one.
 */
function Ladder() {
  const track = React.useRef<HTMLDivElement>(null);
  const motionOk = useMotionOk();
  const { scrollYProgress } = useScroll({ target: track, offset: ["start start", "end end"] });
  const done = useMotionValue(1);
  const p = motionOk ? scrollYProgress : done;
  const climb = useSpring(useTransform(p, [0.06, 0.94], [0, 1]), { stiffness: 140, damping: 26, mass: 0.5 });
  const bottom = useTransform(climb, (v) => `${v * 100}%`);
  const rise = useTransform(p, [0, 0.12], [0, 1]);

  // oldest role at the bottom, the current one at the top
  const roles = [...experiences].reverse();

  return (
    <div ref={track} className="relative h-[250vh]">
      <div className="sticky top-0 flex h-screen flex-col justify-center gap-14 py-10">
        <motion.p style={{ opacity: rise }} className="label flex items-center gap-3 text-muted-foreground">
          <span className="h-px w-10 bg-border" />
          The climb
        </motion.p>

        <div className="relative h-[62vh] w-20 sm:w-40">
          {/* rails: the left one is the timeline's own line */}
          {["left-0", "right-0"].map((side) => (
            <div key={side} className={`absolute bottom-0 top-0 w-px bg-border ${side}`}>
              <motion.div className="h-full w-[3px] origin-bottom -translate-x-px rounded-full bg-accent" style={{ scaleY: climb }} />
            </div>
          ))}

          {Array.from({ length: RUNGS }, (_, k) => (
            <Rung key={k} at={(k + 1) / (RUNGS + 1)} climb={climb} />
          ))}

          {roles.map((r, i) => (
            <RoleLabel
              key={r.role}
              at={(WHERE[i] + 1) / (RUNGS + 1)}
              climb={climb}
              role={r.role}
              company={r.company}
              period={r.period}
            />
          ))}

          <motion.span
            aria-hidden
            style={{ bottom }}
            className="absolute left-1/2 h-5 w-5 -translate-x-1/2 translate-y-1/2 rounded-full bg-accent shadow-[0_0_28px_6px] shadow-accent/50"
          />
          <span className="label absolute -bottom-7 left-0 text-muted-foreground">Start</span>
          <span className="label absolute -top-7 left-0 text-accent">Now</span>
        </div>
      </div>
    </div>
  );
}

export function ExperienceSection() {
  const ref = React.useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.7", "end 0.6"] });
  const scaleY = useSpring(scrollYProgress, { stiffness: 120, damping: 24 });

  return (
    <section id="experience" className="py-24 sm:py-32">
      <div className="section-padding mx-auto max-w-[90rem] space-y-16">
        <SectionHeader index="05" title="Experience" heading="Where I've been shipping production-grade AI." />

        <div ref={ref} className="relative pl-8 sm:pl-14">
          {/* track + scroll-drawn progress line */}
          <div className="absolute bottom-0 left-0 top-0 w-px bg-border" />
          <motion.div
            className="absolute left-0 top-0 h-full w-px origin-top bg-accent"
            style={{ scaleY }}
          />

          <div className="space-y-6">
            {experiences.map((item, i) => (
              <Reveal key={item.role + item.company} delay={i * 0.05}>
                <div className="group relative">
                  <span className="absolute -left-[2.45rem] top-10 h-3 w-3 rounded-full border-2 border-accent bg-background sm:-left-[4.05rem]" />
                  <PourCard className="rounded-3xl border border-border bg-card p-7 transition-colors group-hover:border-accent/50 sm:p-10">
                  <div className="flex flex-col gap-3 md:flex-row md:items-start md:justify-between">
                    <div>
                      <h3 className="font-display text-3xl font-semibold sm:text-4xl">{item.role}</h3>
                      <p className="font-serif-italic mt-2 text-2xl text-accent">{item.company}</p>
                    </div>
                    <span className="label text-muted-foreground">{item.period}</span>
                  </div>
                  <ScrollWords
                    text={item.summary}
                    className="mt-6 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg"
                    dim={0.25}
                  />
                  </PourCard>
                </div>
              </Reveal>
            ))}
          </div>
        </div>

        <Ladder />
      </div>
    </section>
  );
}
