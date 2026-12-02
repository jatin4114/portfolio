"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Reveal } from "@/components/reveal";

export function ResumeSection() {
  return (
    <section id="resume" className="py-10 sm:py-16">
      <div className="section-padding mx-auto max-w-[90rem]">
        <Reveal>
          <Link
            href="https://drive.google.com/file/d/1LFnMRJ-ikRl8qZyeH7EXzMi5wP1KQfH8/view?usp=drive_link"
            target="_blank"
            rel="noreferrer"
            data-cursor="Open"
            className="group relative flex flex-col gap-6 overflow-hidden rounded-[2rem] border border-border p-8 sm:flex-row sm:items-center sm:justify-between sm:p-14"
          >
            {/* accent wipe on hover */}
            <span className="absolute inset-0 -translate-x-full bg-accent transition-transform duration-[600ms] ease-[cubic-bezier(0.76,0,0.24,1)] group-hover:translate-x-0" />
            <span className="relative">
              <span className="label block text-muted-foreground transition-colors group-hover:text-accent-foreground/70">
                Updated February 2026 · PDF
              </span>
              <span className="font-display mt-3 block text-5xl font-semibold transition-colors group-hover:text-accent-foreground sm:text-8xl">
                Resume
              </span>
            </span>
            <span className="relative flex h-16 w-16 items-center justify-center rounded-full border border-border transition-all group-hover:rotate-45 group-hover:border-accent-foreground group-hover:text-accent-foreground sm:h-24 sm:w-24">
              <ArrowUpRight className="h-7 w-7 sm:h-10 sm:w-10" />
            </span>
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
