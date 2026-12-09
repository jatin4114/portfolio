"use client";

import { aboutCopy, aboutStats } from "@/constants/portfolio";
import { Reveal } from "@/components/reveal";
import { ScrollWords } from "@/components/scroll-words";
import { SectionHeader } from "@/components/section-header";
import { Silk } from "@/components/effects/silk";

export function AboutSection() {
  return (
    <section id="about" className="relative isolate py-24 sm:py-32">
      <Silk />
      <div className="section-padding mx-auto max-w-[90rem] space-y-20">
        <SectionHeader index="01" title="About" heading={aboutCopy.headline} />

        <ScrollWords
          text={aboutCopy.summary}
          className="max-w-5xl text-2xl font-medium leading-[1.25] tracking-tight sm:text-4xl lg:text-5xl"
        />

        <div className="grid gap-px overflow-hidden rounded-3xl border border-border bg-border sm:grid-cols-2 lg:grid-cols-4">
          {aboutStats.map((s, i) => (
            <Reveal key={s.label} delay={i * 0.08} y={20} className="bg-background p-6 sm:p-8">
              <p className="label text-muted-foreground">{s.label}</p>
              <p className="font-display mt-6 text-2xl font-semibold leading-tight sm:text-3xl">{s.value}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
