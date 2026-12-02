"use client";

import * as React from "react";
import { nowItems, services } from "@/constants/portfolio";
import { Reveal } from "@/components/reveal";
import { SectionHeader } from "@/components/section-header";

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
        <p className="mt-4 leading-relaxed text-muted-foreground">{text}</p>
      </div>
    </div>
  );
}

export function NowSection() {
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
                <p className="mt-5 text-lg leading-snug sm:text-xl">{n.text}</p>
              </div>
            ))}
          </div>
        </Reveal>

        <div className="grid gap-5 md:grid-cols-3">
          {services.map((s, i) => (
            <Reveal key={s.title} delay={i * 0.08} className="h-full">
              <ServiceCard {...s} index={i} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
