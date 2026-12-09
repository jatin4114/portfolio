"use client";

import * as React from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import { experiences } from "@/constants/portfolio";
import { Reveal } from "@/components/reveal";
import { SectionHeader } from "@/components/section-header";
import { PourCard } from "@/components/effects/pour";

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
                  <p className="mt-6 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
                    {item.summary}
                  </p>
                  </PourCard>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
