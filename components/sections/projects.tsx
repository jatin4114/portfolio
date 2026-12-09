"use client";

import { projects } from "@/constants/portfolio";
import { CaseStudyChapter } from "@/components/case-study";
import { ScrollWords } from "@/components/scroll-words";
import { SectionHeader } from "@/components/section-header";
import { PhotoTrail } from "@/components/effects/photo-trail";

export function ProjectsSection() {
  return (
    <section id="projects" className="overflow-x-clip py-24 sm:py-32">
      <div className="section-padding mx-auto max-w-[90rem]">
        <div className="relative flex min-h-[24rem] flex-col gap-8 py-10 lg:flex-row lg:items-center lg:justify-between">
          <PhotoTrail />
          <SectionHeader index="04" title="Selected work" heading="Things I've built, broken and rebuilt better." />
          <ScrollWords
            text="Keep scrolling: each project opens by itself into a short case study with a walkthrough video, the problem, the approach and the stack."
            className="max-w-sm text-muted-foreground"
            dim={0.3}
          />
        </div>

        <div className="mt-14 space-y-28 sm:mt-20 sm:space-y-40">
          {projects.map((p, i) => (
            <CaseStudyChapter key={p.slug} project={p} index={i} total={projects.length} />
          ))}
        </div>
      </div>
    </section>
  );
}
